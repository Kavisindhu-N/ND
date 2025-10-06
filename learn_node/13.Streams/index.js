//In node js Streams are way to handle reading and writing a data they provide a way to eork with a large amount of data such as reading of files or writing of files or receiving a large amount of data over a network connection without loading the entire data set into memory and stream can be readable, writable or both and can be used with a pipe data between different sources and destination and by default it accepts these 64 kilos of data so you can either write it or read it

import { createReadStream } from 'fs'

// const stream = createReadStream('./data.txt', {highWaterMark:80000})
const stream =createReadStream('./data.txt',{encoding:'utf8'})

stream.on('data',(data) => {
    console.log(data)
})