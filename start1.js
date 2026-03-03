const amount= 12
if(amount<10){
    //console.log("small number")
}
else{
    //console.log("large number")
}
//console.log(`hey it's my first node app`)
// cntrl + `   - to run the code

const secret="it's a secret" //let's keep as local
const name1='pranathi' //let's export these two variables
const name2='bhumi'

//now we try to say hi to names in start1 module by calling them in modules.js file
//once we type console.log(module) in start1.js   "we'll get export "{}"
// we need to move the variables to export{ } in order to access them wherever we want


console.log(module)
module.exports={name1,name2}

// now we use require() in module.js  to access them 

