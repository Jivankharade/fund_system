(async () => {
    try {
        const res = await fetch("http://localhost:4001/api/issues", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: "Test Submission",
                description: "Testing backend",
                location: "Ward 1 - Central",
                category: "Public",
                image: "https://images.unsplash.com/photo-1588714477688-cf28a50e94f7?w=400&h=200&fit=crop",
            }),
        });

        console.log("Status:", res.status);
        const text = await res.text();
        console.log("Response:", text);
    } catch (err) {
        console.error("Fetch Error:", err);
    }
})();
