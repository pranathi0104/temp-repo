//built in modules
// os ,path,fs,http
//os module allows us to interact with operaating system

const os=require('os')
//info about current user
const user=os.userInfo()
console.log(user)

// method returns the system uptime in seconds
console.log(`the system uptime is ${os.uptime()} sec`)

const currentOS={
    name: os.type(),
    release: os.release(),
    totalmemory : os.totalmem(),
    freememory : os.freemem()
}
console.log(currentOS)

//path module allows us to interact with system paths
const path =require('path')

//return the platform specific seperator
console.log(path.sep)

//.join() -joins a sequence of path segments using the platform specific seperator as limiter and it returns a normalized resulting path
const filepath = path.join('/content','subfolder','test.txt')
console.log(filepath)

const basename = path.basename(filepath)
console.log(basename)

//resolve() - it accepts a sequence of paths or segments and returns an absolute path
const abspath=path.resolve(__dirname,'content','subfolder','test.txt')
console.log(abspath)

//fs - interacting with file systems
//two types - sync and async
//sync
const fs = require('fs')

//readFileSync( ) - takes two paramters - path and encoding
const first= fs.readFileSync('./content/first.txt','utf8')
const second = fs.readFileSync('./content/second.txt','utf8')
console.log(first,second)

//create new  file - writeFileSync()- two paramters filename,value we want to pass
fs.writeFileSync('./content/result-sync.txt',`here is the result : ${first},${second}`)

//async 
//asynchronous fxns takes callback fxns as arguments
const first1=fs.readFile('./content/first.txt','utf8',(err,result)=>{
    if(err){
        console.log(err)
        return
    }
    else{
        console.log(`${result} from asynchronus method`)
        fs.writeFile('./content/result-async.txt',`here is the result : ${first} using asynchronus method`,(err,res)=>{
            if(err){
                console.log(err)
                return
            }
            else{
                console.log(res)
            }
        })

    }
})







