const express = require("express")
const app = express()
const fs = require('fs')
const status = require('express-status-monitor')
// Nodejs inbuilt file for zip
const zlib = require('zlib')

app.use(status())

// pipe means where to send, here we are sending it to zlib
fs.createReadStream('./50mb.txt').pipe(zlib.createGzip().pipe(fs.createWriteStream("./sample.zip")))

app.get('/', (req, res) =>
{
    const stream = fs.createReadStream("./50mb.txt", "utf-8")
    stream.on('data', (chunk) => {res.write(chunk);})
    stream.on('end', () => res.end())

})


app.listen(8000, ()=>
{
    console.log(`Server running on http://localhost:8000`);
})