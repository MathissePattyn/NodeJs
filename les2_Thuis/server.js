// const http = require('http');
// const server = http.createServer((req, res) => {
//     if (req.url === '/') {
//         res.write('Hello World');
//         res.end();
//     }
//     if (req.url === '/api/courses') {
//         res.write(JSON.stringify([1, 2, 3]));
//         res.end();
//     }
// });


// server.listen(3000);
// console.log('Listening on port 3000...');

const http = require('http');
const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'application/json'});
    if (req.url === '/') {
        res.write(JSON.stringify({message: 'Welcome to the API'}));
    } else if (req.url === '/api/courses') {
        const users = [
            {id: 1, name: 'John'},
            {id: 2, name: 'Jane'}
        ];
        res.write(JSON.stringify(users));
    } else {
        res.writeHead(404);
        res.write(JSON.stringify({error: 'Not found'}));
    }
    res.end();
});

server.listen(3000);
console.log('Listening on port 3000...');