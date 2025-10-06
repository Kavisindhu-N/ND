import path from 'path';
console.log(path.basename("/home/nd/Desktop/learn_node/4.Path Module/package.json")) //<-gives the last file
console.log(path.basename("/home/nd/Desktop/learn_node/4.Path Module/package.json",".json")) // <- removes the extension
console.log(path.dirname("/home/nd/Desktop/learn_node/4.Path Module/package.json"));// <- prints the directory
console.log(path.extname("/home/nd/Desktop/learn_node/4.Path Module/package.json"));// <- gives the extension alone
console.log(path.join('c:','kavisindhu','courses','redux-toolkit'));//<- provide the path by combining the string
console.log(path.join('c:','kavisindhu','courses','redux-toolkit','..'));// <- it goes up a level
console.log(path.join('c:','kavisindhu','courses','redux-toolkit','..','..'));// <- it goes up 2 level
console.log(path.normalize("///home///nd/Desktop/learn_node///4.Path Module///package.json")); //<-converts the ugly path into clean path
console.log(path.parse("/home/nd/Desktop/learn_node/4.Path Module/package.json"));// <- seperates each and individual word and explain in which category it belong to
console.log(path.parse("/home/nd/Desktop/learn_node/4.Path Module/package.json").base);//<- gives only the base
console.log(path.parse("/home/nd/Desktop/learn_node/4.Path Module/package.json").name);//<- gives the name
console.log(path.parse("/home/nd/Desktop/learn_node/4.Path Module/package.json").ext);//<- gives the extension 



// to learn more about path then see the documentation that huxn referred

