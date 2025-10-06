const greet = (name) =>{
console.log('hello',name);
}

//I need to use the same function in different file.so ↓, tell other file that you can use this same function
module.exports = greet