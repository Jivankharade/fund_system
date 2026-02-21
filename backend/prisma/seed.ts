import "dotenv/config";
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    await prisma.project.create({
        data: {
            name: "Community Water Project",
            budgetEth: 160,
            status: "Active",
            milestones: {
                create: [
                    { title: "Survey & Assessment", status: "completed", funds: "Ξ 15.0" },
                    { title: "Material Procurement", status: "completed", funds: "Ξ 45.0" },
                    { title: "Construction Phase 1", status: "in-progress", funds: "Ξ 80.0" },
                    { title: "Quality Inspection", status: "pending", funds: "Ξ 10.0" },
                    { title: "Final Handover", status: "pending", funds: "Ξ 10.0" },
                ]
            }
        }
    })

    const issue1 = await prisma.issue.create({
        data: {
            title: "Streetlight Outage in Ward 3",
            description: "Multiple streetlights are out on Maple Avenue near the community center.",
            location: "Ward 3 - North District",
            status: "Active",
            category: "Infrastructure",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400&h=200&fit=crop&auto=format&crop=center",
        }
    })

    const issue2 = await prisma.issue.create({
        data: {
            title: "Water Supply Interruption",
            description: "Intermittent water supply reported in residential blocks of Ward 7.",
            location: "Ward 7 - East District",
            status: "In Progress",
            category: "Utilities",
            image: "https://images.unsplash.com/photo-1466979939566-13171f8cb0c4?w=400&h=200&fit=crop&auto=format&crop=center",
        }
    })

    for (let i = 0; i < 42; i++) {
        await prisma.vote.create({ data: { issueId: issue1.id, choice: 'yes' } })
    }
    for (let i = 0; i < 67; i++) {
        await prisma.vote.create({ data: { issueId: issue2.id, choice: 'yes' } })
    }

    await prisma.transaction.create({
        data: {
            type: "vote",
            refId: issue1.id,
            amountEth: 0,
        }
    })

    console.log('Seeded database successfully');
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
