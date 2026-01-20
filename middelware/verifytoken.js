const jwt= require('jsonwebtoken')
const users=require('../models/user')

const verifyToken=async(req,res,next)=>{
   
    const token=req.cookies.token
     console.log(token)
     if(!token){
        return res.status(400).send({msg:'you are not authenticated'})
     }
     try {
        const decode= jwt.decode(token,process.env.secretKey)
        console.log(decode)
        const user= await users.findById(decode.id)
        if (!user) {
            return res.status(400).send({msg:"user not found"})
        }
        req.user=user
        next()
     } catch (error) {
        return res.status(500).send({msg:'invalid token'})
     }
}

module.exports= verifyToken;
