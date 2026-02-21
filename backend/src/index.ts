import "dotenv/config";
import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(
  cors({
    origin: true, // Allow any origin for local dev to prevent localhost/127.0.0.1 mismatch
    credentials: true,
  })
);
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ ok: true, service: "civic-pulse-backend", time: new Date().toISOString() });
});

app.get("/", (req, res) => {
  res.json({
    ok: true,
    service: "civic-pulse-backend",
    message: "API is running with SQLite DB",
  });
});

app.get("/api/issues", async (req, res) => {
  try {
    const issues = await prisma.issue.findMany({
      include: { votes: true },
      orderBy: { createdAt: 'desc' }
    });

    const formattedIssues = issues.map((issue: any) => {
      const positiveVotes = issue.votes.filter((v: any) => v.choice === 'yes').length;
      return {
        ...issue,
        votes: positiveVotes,
      };
    });
    res.json(formattedIssues);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch issues" });
  }
});

app.post("/api/issues", async (req, res) => {
  const { title, description, location, category, image } = req.body || {};
  if (!title || !description) {
    return res.status(400).json({ error: "title and description are required" });
  }
  try {
    const issue = await prisma.issue.create({
      data: {
        title,
        description,
        location: location || "",
        category: category || "General",
        image: image || null,
        status: "Active",
      },
    });
    res.status(201).json({ ...issue, votes: 0 });
  } catch (err) {
    console.error("Error creating issue:", err);
    res.status(500).json({ error: "Failed to create issue" });
  }
});

app.post("/api/issues/:id/vote", async (req, res) => {
  const id = Number(req.params.id);
  const choice = (req.body && req.body.choice) || "yes";

  if (choice !== "yes" && choice !== "no") {
    return res.status(400).json({ error: "choice must be 'yes' or 'no'" });
  }

  try {
    const issue = await prisma.issue.findUnique({ where: { id } });
    if (!issue) return res.status(404).json({ error: "issue not found" });

    await prisma.$transaction([
      prisma.vote.create({
        data: {
          issueId: id,
          choice,
        }
      }),
      prisma.transaction.create({
        data: {
          type: "vote",
          refId: id,
          amountEth: 0,
        }
      })
    ]);

    const updatedIssue = await prisma.issue.findUnique({
      where: { id },
      include: { votes: true }
    });

    res.json({
      ...updatedIssue!,
      votes: updatedIssue!.votes.filter((v: any) => v.choice === 'yes').length
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to cast vote" });
  }
});

app.post("/api/votes", async (req, res) => {
  // alternative vote endpoint that takes issueId from body
  const { issueId, choice } = req.body || {};
  const id = Number(issueId);

  if (choice !== "yes" && choice !== "no") {
    return res.status(400).json({ error: "choice must be 'yes' or 'no'" });
  }

  try {
    const issue = await prisma.issue.findUnique({ where: { id } });
    if (!issue) return res.status(404).json({ error: "issue not found" });

    await prisma.$transaction([
      prisma.vote.create({
        data: {
          issueId: id,
          choice,
        }
      }),
      prisma.transaction.create({
        data: {
          type: "vote",
          refId: id,
          amountEth: 0,
        }
      })
    ]);

    const updatedIssue = await prisma.issue.findUnique({
      where: { id },
      include: { votes: true }
    });

    res.json({
      ok: true,
      issue: {
        ...updatedIssue!,
        votes: updatedIssue!.votes.filter((v: any) => v.choice === 'yes').length
      }
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to cast vote" });
  }
});

app.get("/api/projects", async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      include: { milestones: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

app.get("/api/transactions", async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: { timestamp: 'desc' }
    });
    // Add amountEth string for frontend compatibility if needed
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch transactions" });
  }
});

app.listen(PORT, () => {
  console.log(`[backend] listening on http://localhost:${PORT}`);
});
