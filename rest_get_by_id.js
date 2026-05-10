const http = require("http");
const fs = require("fs");

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
    const method = req.method;
    const url = req.url;

    res.setHeader("Content-Type", "application/json");

    // GET /items/:id
    if (method === "GET" && url.startsWith("/items/")) {
        const id = url.split("/")[2]; // витягуємо id

        try {
            const data = fs.readFileSync("./data.json", "utf-8");
            const items = JSON.parse(data);

            const item = items.find(el => String(el.id) === String(id));

            if (!item) {
                res.writeHead(404);
                return res.end(JSON.stringify({ message: "Not found" }));
            }

            res.writeHead(200);
            return res.end(JSON.stringify(item));

        } catch (err) {
            res.writeHead(500);
            return res.end(JSON.stringify({ error: "Server error" }));
        }
    }

    // все інше
    res.writeHead(404);
    res.end(JSON.stringify({ message: "Route not found" }));
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});