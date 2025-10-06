import greet from "./greet.js"; // <- In this type of import you have to specify the extension. do not forget this else it will give error
import { p1, p2, p3 } from "./people.js"
greet('mythily')
console.log('logged:',p1, p2, p3);

// the above code will give error. two way of solving this error is 
// (1) change the files extension to
// greet.mjs
// index.mjs
//(2) add "type": "module" in package.json
//Here we do not have the package.json. to get it, follow the steps
//Go to the /3.ES6 imports directory -> type : npm init -> keep on click enter then press y to accept that or npm init -y to answer all the questions automatically.now, package.json will be created in this directory:~/Desktop/learn_node/3.ES6 imports.In the package.json include this line:"type": "module",if there is something like this "type": "commonjs" then, change it to "type":"module"

//This is known as es module scope and here console.log(__filename),console.log(__dirname) is not allowed.because this file is being treated as es6 module because it has .js file extension 

//to prevent console.log(__filename),console.log(__dirname) error we can use path module it alloes us to get the path
