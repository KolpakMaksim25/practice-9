const http = require("http");
const fs = require("fs");

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
    const method = req.method;
    const url = req.url;

    res.setHeader("Content-Type", "application/json");

    // DELETE /items/:id
    if (method === "DELETE" && url.startsWith("/items/")) {

        const id = url.split("/")[2];

        try {

            const data = fs.readFileSync("./data.json", "utf-8");
            const items = JSON.parse(data);

            // шукаємо item
            const item = items.find(item => String(item.id) === String(id));

            // якщо не знайдено
            if (!item) {
                res.writeHead(404);
                return res.end(JSON.stringify({ message: "Not found" }));
            }

            // видаляємо item
            const updatedItems = items.filter(
                item => String(item.id) !== String(id)
            );

            // записуємо назад
            fs.writeFileSync(
                "./data.json",
                JSON.stringify(updatedItems, null, 2)
            );

            // success
            res.writeHead(200);
            return res.end(JSON.stringify({ message: "Deleted" }));

        } catch (err) {

            res.writeHead(500);
            return res.end(JSON.stringify({ error: "Server error" }));

        }
    }

    // інші маршрути
    res.writeHead(404);
    res.end(JSON.stringify({ message: "Not found" }));
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});