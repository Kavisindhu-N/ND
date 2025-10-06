import URL  from 'url'
const myURL = new URL("https://www.example.com:8080/p/a/t/h?query=string#hash")
console.log(myURL.hash);
console.log(myURL.host);
console.log(myURL.hostname);
console.log(myURL.port);
console.log(myURL.href);
console.log(myURL.protocol);
console.log(myURL.search);//<- it will return a qury that you are searching for
console.log(myURL.searchParams);


//Below noth example will give the same output
console.log(myURL.toString());
console.log(myURL.toJSON());

