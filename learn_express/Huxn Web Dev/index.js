import express from "express"
import students from "./routes/student.js"
import jsonResponse from "./jsonResponse.js"
import path from 'path'
import route from './routes/templateEngineSetup.js'

const app = express()

//BASIC ROUTE
app.get('/', (_, res) => {
    res.send("This is my express")
})
app.get('/about', (_, res) => {
    res.send("<h2>About</h2>")
})
app.get('/contact', (_, res) => {
    res.send("<h2>Contact</h2>")
})


//ROUTE HANDLERS
app.get('/example/b', (req, res, next) => {
    console.log('the response will be sent by the next function ...')
    next()
}, (req, res) => {
    res.send('Hello from B!')
})

//__AN ARRAY OF CALLBACH FUNCTION CAN HANDLE A ROUTE
const cb0 = (req, res, next) => {
    console.log('CB0')
    next()
}

const cb1 = (req, res, next) => {
    console.log('CB1')
    next()
}

const cb2 = (req, res) => {
    res.send('Hello from C!')
}

app.get('/example/c', [cb0, cb1, cb2])

//__A COMBINATION OF INDEPENDENT FUNCTIONS AND ARRAYS OF FUNCTIONS CAN HANDLE A ROUTE.
const cba = (req, res, next) => {
    console.log('CB0')
    next()
}

const cbb = (req, res, next) => {
    console.log('CB1')
    next()
}

app.get('/example/d', [cba, cbb], (req, res, next) => {
    console.log('the response will be sent by the next function ...')
    next()
}, (req, res) => {
    res.send('Hello from D!')
})

//NESTED ROUTING
app.get('/products/mobile', (_, res) => {
    res.send('This is nested routing')
})

//ROUTER
app.get('/student', (_, res) => {
    res.send("get all students")
})
app.post('/student', (_, res) => {
    res.send("Add a student or create a student")
})
app.put('/student', (_, res) => {
    res.send("update")
})
app.delete('/student', (_, res) => {
    res.send("delete")
}) // instead of doin this, we can do like the below example

app.route('/student')
    .get((_, res) => res.send('get All students'))
    .post((_, res) => res.send('Add student'))
    .put((_, res) => res.send('update student'))
    .delete((_, res) => res.send('delete student')) //Instead of doing this, we can use like the below(using Router)

app.use("/students", students) //<- please learn about middleware(dev,express official site and notebook)

//ROUTE PARAMS
app.delete("/teacher/delete/:id", (req, res) => {
    // res.send(req.params.id);
    // res.send(req.baseUrl) [90 - 91] = you can only send one response per request.
    // After the first res.send(...), the response is already sent to the client.
    const { id } = req.params
    res.send({
        id: req.params.id,
        baseUrl: req.baseUrl,
        retrivedIdByDestructuring: id
    });
})

//__MULTIPLE ROUTE PARAMS
app.delete("/stream/:departmentId/:teacherId", (req, res) => {
    const { departmentId, teacherId } = req.params
    // res.send(`${departmentId, teacherId}`) // it only prints the last id
    res.send(`${departmentId} ${teacherId}`)
    console.log(departmentId, teacherId) // it prints both id
})

//__app.param
app.param("id", (req, res, next, id) => {
    console.log(`id: ${id}`);
    next()
}) //app.param("id", callback) This is an Express middleware that gets called whenever a route contains :id as a parameter.In your case, id is the name of the route parameter.This says: “Whenever a route has a parameter named id, run this middleware first.”

app.get("/user/:id", (req, res) => {
    console.log("This is user id path");
    res.send("Response ok")
})

//QUERY STRING
app.get("/product", (req, res) => {
    const { category, id } = req.query
    // res.send(category, id) //res.send() only accepts one argument.If you pass multiple arguments like res.send(category, id), only the first one (category) is used, and the second one (id) is ignored.alternatives:res.send({ category, id });res.send(`Category: ${category}, ID: ${id}`);
    res.send({ category, id }); //http://localhost:8000/product?category=cherry&id=90
})
//__Handling Missing Parameters:
/* app.get("/search", (req, res) => {
    const term = req.query.term;
    const category = req.query.category || "all"; // option:1

    if (!term) {
        return res.status(400).send("Error: 'term' is required");//option:2
    }

    res.send(`Searching for ${term} in category ${category}`);
}); */

//SENDING JSON
app.get("/jsonResponse", (req, res) => {
    res.send(jsonResponse)
})

//SERVING STATIC FILES
app.use(express.static('./public'))
app.get("/public", (_, res) => {
    res.sendFile(path.join(process.cwd(), "./public/index.html"))
})   /*in the REPLE-> const 
path = require('path')
undefined
    > process.cwd()
'/home/nd/Desktop/learn_express/Huxn Web Dev'
    > path.join(process.cwd(), "./public/index.html")
'/home/nd/Desktop/learn_express/Huxn Web Dev/public/index.html' */

//TEMPLATE ENGINE SETUP
//npm install ejs
app.set('view engine', 'ejs') // the folder name must be 'view' because when you do ,it automatically looks inside a folder called views (default) for your .ejs templates.
app.use("/ejs", route)


app.listen(8000, () => console.log("app is runnong on port 8000"))