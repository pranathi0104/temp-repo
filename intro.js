// globals- no window
// when we run our js code in the browser , a global object is created automatically it is called window . the properties of window object are called as global variable and the fxns of window object are called as global fxns
//global obj is called as environment in common
//node has its own global object called global

//__dirname - path to current directory
//__filename - file name
// require - function to use modules (commonJS)
//module - info abt current module(file)
// process - info abt env where the progrram is being executed


/*setInterval(() => {
  console.log("hello world")
    
}, 1000);
*/
// to stop the execution of this press cntrl +c 

function sayhi(name){
    console.log(`hello ${name}`)
}
module.exports = sayhi
//there are other syntaxes of using export
//way 1 
//module.exports.items=['i1','i2']
//way2
// const person={name:"bob"}

const n1=5
const n2=10
function addval(){
    console.log(`the sum is ${n1+n2}`)

}
addval()
