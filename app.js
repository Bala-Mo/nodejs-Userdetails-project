const express = require("express");

const bodyParser = require("body-parser");

const mongoose = require("mongoose");

const User = require("./models/user");
const req = require("express/lib/request");
const bcrypt = require('bcryptjs');
const tokenGenerator = require("./token");
const routes = require("./routes/userRouter");

// const bcrypt = require('bcryptjs');

const app = express();
app.listen(8080);

const cors= require("cors");
// const jsonwebtoken = require("jsonwebtoken");


// for cors error (*need to installs [npm i cors] )
const corsOptions ={

    origin:'*',

    credentials:true,

    OptionSuccessStatus:200,

}
app.use(cors(corsOptions))

mongoose
  .connect(
    //"mongodb+srv://shanmugam:bOtyZSrk8WlGOi0g@testclustor.vlchj.mongodb.net/crud?retryWrites=true&w=majority",
  //  "mongodb+srv://admin:NmH1IeYSQvBA1dYU@testclustor.vlchj.mongodb.net/mongoDB?retryWrites=true&w=majority",
  "mongodb+srv://bala:balambigai@cluster0.dwb5i6q.mongodb.net/?retryWrites=true&w=majority",
    { useNewUrlParser: true, useUnifiedTopology: true }
  )
  .then(() => {
    console.log("Connected to database!");
  })
  .catch((e) => {
    console.log("Connection failed!" +e);
  });
  //mongoose.set('useFindAndModify', false);

  app.use(bodyParser.json());
  app.use(bodyParser.urlencoded({ extended: false }));
  
  app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");

    res.setHeader(
      "Access-Control-Allow-Headers",
      "Origin, X-Requested-With, Content-Type, Accept"
    );

    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET, POST, PATCH, PUT, DELETE, OPTIONS"
    );
    
    next();
  });

  app.use("/api",routes);
 
   

    
  


  // app.put("/api/users/:id", (req, res) => {
  
  //   console.log("****id ",req.params.id);
  //     User.findByIdAndUpdate(req.params.id,{ ...req.body }).then(documents => {
  //       console.log("****id ",req.params.id);
      
  //       try{
  //       if(documents!=null){
  //         res.status(200).json(documents); // (this will return the current id with request body as a response)
  //       }
  //       else{
  //         console.log("%%% ",res.status);
  //         res.status(404).json({
  //           errortext:res.message,
  //           message: "User not found!" + res.errored,
            
  //         });
  //       }
  
  //       }catch(error){
  //       console.log("****** ", error.message);
  //       res.status(500).json({
  //         errortext:res.message,
  //         message:"internal server error"+error 
  //       })
  //     }
        
  //      });
  //   });




 
    
  module.exports = app;







  