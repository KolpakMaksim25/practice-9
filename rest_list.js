const http = require("http");
const fs = require("fs");

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
    const method = req.method;
    const url = req.url;

    res.setHeader("Content-Type", "application/json");

    // ONLY GET /items
    if (method === "GET" && url === "/items") {
        try {
            const data = fs.readFileSync("./data.json", "utf-8");
            const items = JSON.parse(data);

            res.writeHead(200);
            return res.end(JSON.stringify(items));
        } catch (err) {
            res.writeHead(500);
            return res.end(JSON.stringify({ error: "Cannot read file" }));
        }
    }

    // wrong routes / methods
    res.writeHead(404);
    res.end(JSON.stringify({ message: "Not found" }));
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});