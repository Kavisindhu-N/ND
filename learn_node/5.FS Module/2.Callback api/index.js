import * as fs from 'fs'

//Here we are not going to use try/catch because it is not a promise we are going to use callback. We can use all the methods that we used in Promise api/index.jsx in Callback api and sync api
fs.mkdir('/home/nd/Desktop/callbackFileCreation',(error) => {
    // if(error) throw new Error(`${error} failed to create a file`);
    // if(error) throw error
    // console.log('created');
    error && console.log('err from log',error);
    // throw new Error (`${error} failed to create a file`)
    console.log('from the log manually written',error);
})


