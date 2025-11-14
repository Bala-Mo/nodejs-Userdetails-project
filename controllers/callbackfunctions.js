const User = require("../models/user");
const bcrypt = require('bcryptjs');
const tokenGenerator = require("../token");
const jsonwebtoken = require("jsonwebtoken");




 const registration = async(req, res) => {
    console.log("**** ",req.body);
      hashEcrypted = await bcrypt.hash(req.body.password, 12);
      console.log("success " , hashEcrypted);
  
      const user = new User({
        userName: req.body.userName,
        password: hashEcrypted,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        phone: req.body.phone,
        role: req.body.role
      });
       const userExist = await User.findOne({ userName: req.body.userName });
      if (userExist){
      return res.status(400).send({ message: "User already exists" });
      } else{
     user.save().then(createdUser => {
        res.status(201).json({
          message: "User added successfully",
          userId: createdUser._id
        });
      });
    }
}


const login = (req, res) => {
  
  
    console.log("get api works for userName");
    console.log("****username ",req.body.userName);
     User.findOne({userName:req.body.userName}).then(documents => {
        console.log("****username ",req.body.userName);
        console.log("11111 ",documents);
      
        try{
      if(documents == null){
        res.status(404).json({
          message:"****user not found****",
          
        });
      }
        const match =  bcrypt.compare(req.body.password,documents.password)
        if(!match){
           res.status(401).json({
              message:" you are Unauthorized!!"
            });
          }
          
  
            const token =  tokenGenerator(req.body.userName,documents.role);
            console.log(token);
            if(token){
            res.status(200).json({
                    token: token,
                    users:documents
                })
              }
          
        
  
        }catch(error){
        console.log("****** ", error.message);
        res.status(500).json({
          errortext:res.message,
          message:"internal server error"+error 
        })
      }
        });
}




const fetchUserid =(req, res) => {
  
  
    console.log("get api works for userId");
    console.log("****id ",req.params.id);
      User.findById(req.params.id).then(documents => {
        console.log("****id ",req.params.id);
      
        try{
        // console.log("%%% ",hhh);
        if(documents!=null){
          res.status(200).json(documents); // this will return the current id as a response
        }
        else{
          console.log("%%% ",res.status);
          res.status(404).json({
           errortext:res.message,
            message: "User not found!" + res.errored,
            
          });
        }
  
        }catch(error){
        console.log("****** ", error.message);
        res.status(500).json({
          errortext:res.message,
          message:"internal server error"+error 
        })
      }
        
       
        
      });
}
const getwholeUserdata = (req, res) => {
    
    console.log("get api works");
      User.find().then(documents => {
        if(documents!=null){
          res.status(200).json({
            message: "Users fetched successfully3453454!",
            users: documents.map(user => user.toObject({ getters: true }))
          });
        }else{
          res.status(404).json({
            message: "User not found!"
            
          });
        }
        
      });

}

const deleteUserdata = (req, res) => {
    console.log("DELETE Request Called for /api endpoint");
    const bearerHeader = req.headers['authorization'];
    console.log("GOT THE TOKEN ", bearerHeader);
    try{
      if (bearerHeader) {
        const bearer = bearerHeader.split(' ');
        const bearerToken = bearer[1];
      const data = jsonwebtoken.verify(bearerToken,process.env.JWT_SECRET_KEY);
      const adm = data.role;
      const use = data.userName;
      console.log("****username ",use);
      console.log("****role ",adm);
     if(adm !="admin"){
        console.log("***** ",adm);
        console.log("Access Denied!!!!");

         res.status(401).json({
          message:" you are Unauthorized!!"
        });
    
    
  }
  else{
    User.deleteOne({id:(req.params.id)}).then(documents => {
    res.status(200).json({
      message: "user deleted successfully"
    })
  })
  }
    }
  }
    catch(error){
      res.status(500).json({
        errortext:res.message,
        message:"internal server error"+error 
      })
    }
}

const updateUserdata = (req, res) => {
  
    console.log("****id ",req.params.id);
      User.findByIdAndUpdate(req.params.id,{ ...req.body }).then(documents => {
        console.log("****id ",req.params.id);
      
        try{
        if(documents!=null){
          res.status(200).json(documents); // (this will return the current id with request body as a response)
        }
        else{
          console.log("%%% ",res.status);
          res.status(404).json({
            errortext:res.message,
            message: "User not found!" + res.errored,
            
          });
        }
  
        }catch(error){
        console.log("****** ", error.message);
        res.status(500).json({
          errortext:res.message,
          message:"internal server error"+error 
        })
      }
        
       });
}


  

    module.exports = {
        registration,
        login,
        fetchUserid,
        getwholeUserdata,
        deleteUserdata,
        updateUserdata
    } ;
    