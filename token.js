const jsonwebtoken = require("jsonwebtoken");
require("dotenv").config();   //env library config command

const tokenGenerator = (userName,role)=> {
    const token = jsonwebtoken.sign(
        {userName:userName,role:role},
        process.env.JWT_SECRET_KEY);

        return token;
       
}

module.exports = tokenGenerator;








// const jsonwebtoken = require("jsonwebtoken");
//  require("dotenv").config();

// const tokenGenerator = function token(userName) {
//     const token = jsonwebtoken.sign(
//         userName,
//         process.env.JWT_SECRET_KEY);

//         return token;
       
// }

// module.exports = tokenGenerator;