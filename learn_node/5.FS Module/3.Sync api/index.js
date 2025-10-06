import * as fs from 'fs'
fs.mkdirSync('/home/nd/Desktop/syncApiFileCreation', { recursive: true })


//Example difference:
// fs.mkdir (async) → uses callback / promise.
// fs.mkdirSync (sync) → just runs and blocks.

//Remove Diretory
fs.rmdirSync('/home/nd/Desktop/syncApiFileCreation') // <- we do not have to mention try/catch and callback if you are working with sync and you should not forget to put sync in ths version of working