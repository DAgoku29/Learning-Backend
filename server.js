import http from "node:http";

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.end("Welcome to the Home Page");
    } else if (req.url === "/users") {
        res.end("Welcome to the Users Page");
    } else if (req.url === "/about") {
        res.end("Welcome to the About Page");
    } else {
        res.statusCode = 404;
        res.end("404-Page not found");
    }

});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});