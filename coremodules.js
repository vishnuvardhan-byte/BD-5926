// FS (File System) --> i/0 (synchronous and Asynchronous operations)

// Synchronous (readFile)
const fs = require("fs");
const fileContents = fs.readFileSync("./read.txt", "utf-8");
console.log(fileContents);

// Asynchronous (readFile)
fs.readFile("./read.txt", "utf-8", (err, data) => {
  if (err) {
    console.log(err);
  } else {
    console.log(data);
  }
});

// Synchronpus (writeFile)
fs.writeFileSync("./write.txt", "I am writing a File");

// Asynchronus (writeFile)
fs.writeFile("./write.txt", "I am writing a file", (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("File Writeen successfully");
  }
});

fs.writeFile("./write.txt", " Append the text ", { flag: "a" }, (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("File appended successfully");
  }
});

// delete File
fs.unlink("./remove.txt", (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("file Removed");
  }
});

// http - Server Creation

const http = require("http");
const server = http.createServer((req, res) => {
  res.end("Server created Successfully");
});
server.listen(3000, () => {
  console.log("server created");
});

// os (cross platform , os tasks, system info)
const os=require("os")
// platform()
console.log(os.platform())
// type()
console.log(os.type())
// architecture
console.log(os.arch())
// version()
console.log(os.version())
// release()
console.log(os.release())

// Network Interface (IP address)
const os = require("os");
const networkInterfaces = os.networkInterfaces();
for (const interfaceName in networkInterfaces) {
  for (const net of networkInterfaces[interfaceName]) {
    if (net.family === "IPv4" && !net.internal) {
      console.log("IP Address:", net.address);
    }
  }
}

// path (handling & transforming across diff os, cross platform)
// join() -join path segments
path.join("src", "utils", "file.js");
// resolve() - path segments into an absolute path
console.log(path.resolve('file.txt'));
// __dirname
console.log('Directory name:', __dirname);
// __filename
console.log('File name:', __filename);
// extname()
const path = require('path');
const extension = path.extname('file.txt');
console.log(extension);

// buffer - working with binary data-- fixed lenght --raw memory allocation -- outside of v8 engine
// Create a buffer from a string
const buf = Buffer.from('Hello, Node.js!');
// toString()
console.log(buf.toString()); // 'Hello, Node.js!'
console.log(buf[0]); // 72 (ASCII for 'H')
console.log(buf.length); // 15

// alloc()
const buffer1 = Buffer.alloc(10);
console.log(buffer1);

// streams -- i/o handling , read or write continiously, effecient data processing , manipulation.
// readStream()--> Read data from source
const fs = require("fs");
const readStream = fs.createReadStream("data.txt", "utf8");
readStream.on("data", (chunk) => {
  console.log(chunk);
});
readStream.on("end", () => {
  console.log("File reading completed");
});
readStream.on("error", (err) => {
  console.log(err);
});

// writeStream() --> write data to source
const fs = require("fs");
const writeStream = fs.createWriteStream("output.txt");
writeStream.write("Hello Node.js\n");
writeStream.write("This is a write stream example\n");
writeStream.end("File writing completed");
writeStream.on("finish", () => {
  console.log("Data written successfully");
});
writeStream.on("error", (err) => {
  console.log(err);
});

// pipe()--> to combine readStream & writeStream , automatically managing the flow of data
const fs = require('fs');
const readableStream = fs.createReadStream('source.txt');
const writableStream = fs.createWriteStream('destination.txt');
readableStream.pipe(writableStream);
readableStream.on('error', (err) => {
  console.error('Read error:', err);
});
writableStream.on('error', (err) => {
  console.error('Write error:', err);
});
writableStream.on('finish', () => {
  console.log('File copy completed!');
});

