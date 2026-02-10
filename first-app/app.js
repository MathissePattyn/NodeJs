function sayHello(name){
    console.log("Hello, " + name + "!");
}

sayHello("Vives");

const greet = name => console.log(`Hello, ${name}!`);


greet("Nodejs");

//CTRL + S to save the file
//node app.js to run the file in terminal
//You should see the output: Hello, Nodejs!