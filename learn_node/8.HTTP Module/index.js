//HUXN WEB DEV
import http from 'http'

const server1 = http.createServer((req, res) => {
    // console.log(req);
    res.setHeader('Contetnt-Type', 'text/html')
    res.statusCode = 404 // <-If bad req
    res.statusMessage = 'Bad requst'
    res.writeHead(202, 'Good', { 'content-type': 'text/html' }) // <- Shorthand for status(code, message & header )
    res.write('<h2>Response from node</h2>')
})

server1.listen(8000, () => console.log('server up'))



//WEB DEV SIMPLIFIED
import fs from 'fs'
const port = 8000
const server = http.createServer((req, res) => {
    res.writeHead('index.html', { 'Content-Type': 'text/html' })
    fs.readFile('index.html', (err, data) => {
        if (err) {
            res.writeHead(404)
            req.write('Error: file not found')
        } else {
            res.write(data)
        }
        res.end()
    })
})

// Listening on port 8000
server.listen(port, (error) => {
    if (error) {
        console.log('Something went erong', error);
    } else {
        console.log('Server is listening on port : ', port);
    }
})


