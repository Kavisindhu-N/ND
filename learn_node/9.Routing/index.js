import http from 'http'
const server = http.createServer((req, res) => {
    console.log(req.url);
    if (req.url === '/') {
        res.writeHead(200, 'ok', { "Content-Type": "text/html" })
        res.end("<h1>Home</h1>")
        res.end("<a href = '/contact'>Contact Page </a>")
        //______________________________________________________________________
        //| The above code only prints the text Home. It will not print the link
        //| Correct way?
        //| res.end(`
        //| <h1>Home</h1>
        //| <a href="/contact">Contact Page</a>
        //|`);
        //| OR
        //| res.write("<h1>Home</h1>");
        //| res.write("<a href='/contact'>Contact Page</a>");
        //| res.end(); 👈 must call this at the end.Ends (closes) the response.
        //|If you don’t call res.end():
        //|Response never completes → The browser keeps “waiting” because it  
        //|thinks more data might still come.
        //|In DevTools (Network tab), you’ll see the request stuck in pending.
        //|The spinning loader in the browser tab won’t stop.
        //|Sometimes the browser shows partial content (like <h1>Home</h1>),
        //|but it won’t fully “finalize” the page render because technically the 
        //|server never said “I’m done.”
        //|The connection stays open → bad for performance because resources    aren’t freed.
        //|____________________________________________________________________

    } else if (req.url === '/about') {
        res.writeHead(200, 'ok', { "Content-Type": "text/html" })
        res.end("<h2>About</h2>")
    } else if (req.url === "/contact") {
        res.writeHead(200, 'ok', { "Content-Type": "text/html" })
        res.end("<h3>Contact</h3>")
    } else {
        res.writeHead(404, 'Bad', { "Content-Type": "text/html" }) // If i did not provide this, even for the bad req the nwtwork tab will show the ststus:200 ok
        res.end("<h1>404 Page not found :( </h1>")
    }
})

server.listen(8000, () => console.log("server up"))