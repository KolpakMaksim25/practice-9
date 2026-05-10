const http = require("http");
const fs = require("fs");

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
    const method = req.method;
    const url = req.url;

    res.setHeader("Content-Type", "application/json");

    // PUT /items/:id
    if (method === "PUT" && url.startsWith("/items/")) {

        const id = url.split("/")[2];

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {

                const updates = JSON.parse(body);

                const data = fs.readFileSync("./data.json", "utf-8");
                const items = JSON.parse(data);

                const index = items.findIndex(item => String(item.id) === String(id));

                // якщо item не знайдено
                if (index === -1) {
                    res.writeHead(404);
                    return res.end(JSON.stringify({ message: "Not found" }));
                }

                // оновлення
                items[index] = {
                    ...items[index],
                    ...updates
                };

                // запис назад у файл
                fs.writeFileSync(
                    "./data.json",
                    JSON.stringify(items, null, 2)
                );

                // відповідь
                res.writeHead(200);
                return res.end(JSON.stringify(items[index]));

            } catch (err) {
                res.writeHead(400);
                return res.end(JSON.stringify({ error: "Invalid JSON" }));
            }
        });

        return;
    }

    // інші маршрути
    res.writeHead(404);
    res.end(JSON.stringify({ message: "Not found" }));
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});