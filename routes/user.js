const express=require('express')
const jwt=require('jsonwebtoken')
const users=require('../models/user')
const passport=require('passport')
const verifyToken = require('../middelware/verifytoken')

const userRouter= express.Router()

userRouter.get('/google',passport.authenticate('google',{scope:['profile','email']}))

userRouter.get('/google/callback',passport.authenticate('google',{
    failureRedirect:'/login',
    session:false
}),
(req,res)=>{
    const payload={id:req.user._id}
    const token=jwt.sign(payload,process.env.secretKey,{expiresIn:'3d'})
    res.cookie('token',token,{httpOnly:true,maxAge:24*60*60*1000*3,secure:false})
    res.redirect('http://localhost:5173')
} 
)



userRouter.get('/facebook',passport.authenticate('facebook',{scope:['email']}))

userRouter.get('/facebook/callback',passport.authenticate('facebook',{
    failureRedirect:'/login',
    session:false
}),
(req,res)=>{
    const payload={id:req.user._id}
    const token=jwt.sign(payload,process.env.secretKey,{expiresIn:'3d'})
    res.cookie('token',token,{httpOnly:true,maxAge:24*60*60*1000*3,secure:false})
    res.redirect('http://localhost:5173')
} 

)

userRouter.get('/current_user',verifyToken, (req,res)=>{
    const user=req.user
    // const html=`
    // <h1>${user.name}</h1>
    // <img src="${user.picture_profile}" alt="image"/>
    // <p>email: ${user.email}</p>
    // `
    res.status(200).send({msg:'connected user', user})
})



module.exports=userRouter

