const greet = require("./greet")    // <-  Note there is no .js extension
const { people1, people2, people3 } = require("./people.js") //  <- Note there is .js extension
//This alloes us to use the function which is defined some other files

greet(people1)
greet(people2)
greet(people3)


