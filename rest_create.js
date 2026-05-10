const http = require("http");
const fs = require("fs");

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
    const method = req.method;
    const url = req.url;

    res.setHeader("Content-Type", "application/json");

    // POST /items
    if (method === "POST" && url === "/items") {
        let body = "";

        // читаємо body
        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const newItem = JSON.parse(body);

                // читаємо файл
                const data = fs.readFileSync("./data.json", "utf-8");
                const items = JSON.parse(data);

                // додаємо новий елемент
                items.push(newItem);

                // записуємо назад у файл
                fs.writeFileSync("./data.json", JSON.stringify(items, null, 2));

                // відповідь
                res.writeHead(201);
                return res.end(JSON.stringify(newItem));

            } catch (err) {
                res.writeHead(400);
                return res.end(JSON.stringify({ error: "Invalid JSON or file error" }));
            }
        });

        return;
    }

    // всі інші маршрути
    res.writeHead(404);
    res.end(JSON.stringify({ message: "Not found" }));
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});