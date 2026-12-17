import http from "node:http";

const server = http.createServer((req, res) => {
    if (req.url === "/users") {
        const users = [
            {
                "id": 1,
                "name": "Divyanshu",
                "role": "SWE-1"
            },

            {
                "id": 2,
                "name": "Eren",
                "role": "SWE-1"
            }
        ];

        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(users));
    } else {
        res.statusCode = 404;
        res.end("404-Page not found");
    }
});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});

