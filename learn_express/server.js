// Creating Express Server
const express = require('express')
const app = express()

app.get('/',(req,res) => {
    // console.log('here');
    // res.send('hi')
    // res.status(500).send('hi') // this line prints 'hi' as well as prints Internel server error in log
    // res.status(500).json({"message":"Error"})
    //If you don't care about the status and want it to be the default succes status then you can do like the below code
    // res.json({"message":"Error"}) // When you run this code you will not see any error in the log but you see this error message in the UI because the status code is set to 200 by default


    // If you want to allow the user to download a file :
    res.download('server.js') //<- After you run this, the file server.js(current file that you are in) will be downloaded
})

// When the user visit / then the cb function will be executed.here send is not often used. It is great for testing purpose

app.listen(3000)

import express from 'express';
import { create, getAll, getById, update, deleteOne } from './controller';

const endpoint = express.Router();

endpoint.post('/create', create);
endpoint.post('/getAll', getAll);
endpoint.post('/get/:id', getById);
endpoint.put('/update/:id', update);
endpoint.delete('/delete/:id', deleteOne);

// Member management routes
// endpoint.post('/:id/members', addMember);
// endpoint.get('/:id/members', getMembers);
// endpoint.delete('/:id/members/:userId', removeMember);

export default endpoint;

