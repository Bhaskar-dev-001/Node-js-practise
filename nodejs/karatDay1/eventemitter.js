const Eventemitter = require('events');
const events = new Eventemitter();

function greet(name){
    console.log("hello",name);
}
events.on("welcome",greet);

events.emit("welcome","Ram");

