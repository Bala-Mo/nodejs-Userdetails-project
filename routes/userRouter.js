//const User = require("../models/user");
const express = require("express");
// const app = express();
const router = express.Router();
//const bcrypt = require('bcryptjs');
const callfunctions = require("../controllers/callbackfunctions");

// const express = require('express');

// const router = express.Router();


router.post("/register", callfunctions.registration);
router.post("/login", callfunctions.login);
router.get("/users/:id", callfunctions.fetchUserid);
router.get("/users", callfunctions.getwholeUserdata);
router.delete("/users/:id", callfunctions.deleteUserdata);
router.put("/users/:id", callfunctions.updateUserdata);
  module.exports = router;

  











































//   const User = require("../models/user");
// const express = require("express");
// // const app = express();
// const router = express.Router();
// const bcrypt = require('bcryptjs');
// const callfunctions = require("../controllers/callbackfunctions");

// // const express = require('express');

// // const router = express.Router();


// router.post("/users", async(req, res) => {
//   console.log("**** ",req.body);
//     hashEcrypted = await bcrypt.hash(req.body.password, 12);
//     console.log("success " , hashEcrypted);

//     const user = new User({
//       userName: req.body.userName,
//       password: hashEcrypted,
//       firstName: req.body.firstName,
//       lastName: req.body.lastName,
//       email: req.body.email,
//       phone: req.body.phone,
//       role: req.body.role
//     });
//      const userExist = await User.findOne({ userName: req.body.userName });
//     if (userExist){
//     return res.status(400).send({ message: "User already exists" });
//     } else{
//    user.save().then(createdUser => {
//       res.status(201).json({
//         message: "User added successfully",
//         userId: createdUser._id
//       });
//     });
//   }
//   });

//   module.exports = router;

  