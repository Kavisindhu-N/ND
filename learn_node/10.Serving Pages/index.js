import http from 'http'
import fs from 'fs'
const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, "OK", { "Content-Type": "text/html" })
        fs.readFile("./Public/home.html", (error, data) => {
            if (error) throw error
            res.end(data)
        })
    } else if (req.url === '/about') {
        res.writeHead(200, "OK", { "Content-Type": "text/html" })
        fs.readFile("./Public/about.html", (error, data) => {
            if (error) throw error
            res.end(data)
        })
    } else {
        res.writeHead(404,"BAD",{"content-type":"text/html"})
        res.end("<p>404 Page not found :( </p>")
    }
})

server.listen(8000, () => console.log('server up'))