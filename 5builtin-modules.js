// the last module is http
//http module allows us to set up the web server
const http = require('http')

//creating a server - the argument is a callback fxns with two paramters req,res
//request- represents the incoming request placed by a client
//response - what we are sending back ...  refers to response 
//both request n response are objects
const server = http.createServer((req,res)=>{
   if(req.url === '/'){
    //if user is try to request a resource from the homepage then we display the following msg
    // "/" represents the home page
    res.end('welcome to our homepage ')
    
   }
   if(req.url === '/about'){
    //if user is requesting a resource from the about page  then we display the following msg
    res.end('here is our short history ')
    }
    //if the address url isn't availabe 

    res.end(`
        <h1>Oops</h1>
        <p> we can't seem to find the page you are looking for</p>
        <a href="/">back home</a>
        `)
   
   
   


})


//define the port which the server is listening to
server.listen(5000)