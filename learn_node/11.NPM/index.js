import http from 'http'

const server = http.createServer((req,res) =>{
    res.writeHead(200,"ok",{"content-type":"text/html"})
    res.end("<h1>Script is runned by nodemon-changed by kavisindhu.N</h1>")
})

server.listen(8000)