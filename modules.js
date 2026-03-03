
//commonJS - every file is module (by default)
//modules - encapsulated code (only share minimum)

//now we try to say hi to names in start1 module by calling them in modules.js file
//once we type console.log(module) in start1.js   "we'll get export "{}"
// we need to move the variables to export{ } in order to access them wherever we want

const names = require('./start1')
console.log(names)
const sayhi= require('./intro')
sayhi(names.name1)


