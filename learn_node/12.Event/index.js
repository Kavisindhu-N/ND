import EventEmitter from 'events'
//Creating Instance

const customeEmitter = new EventEmitter()

// 1. on : liten/regiter for an event
// 2. once : liten/regiter for an event
// 3. emit : emit/call an event

customeEmitter.on('response', (name1,id) => {
    console.log(`user: ${name1} id: ${id}`)
})

customeEmitter.emit('response','kavi',19);
customeEmitter.emit('response','sindhu',19);

// In the above example we can print multiple times beacuse in the 10th line we used on. Now you change that on -> once and run the program , you can only see the first print user: kavi id: 19 which means once aloows only once to use that code

