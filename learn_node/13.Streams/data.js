import fs from 'fs'
for (let i = 0; i <= 1000; i++) {
    fs.writeFileSync('./data.txt', `${i}\n`, { flag: 'a' })
}
//After running this code it will create a file named data.txt