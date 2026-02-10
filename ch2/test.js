// console.log(module)
// console.log(globalThis.module)

(function(exports, require, module, __filename, __dirname) {
    var message = "Hello World"
    console.log(message)
})()

console.log(__filename)
console.log(__dirname)

// test.js
console.log('Module ID:', module.id);
console.log('Module filename:', __filename);
console.log('Module dirname:', __dirname);
console.log('Module exports:', module.exports);