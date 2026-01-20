const express= require('express')
const connectdb = require('./config/config')
const passport=require('passport')
const session=require('express-session')
require('dotenv').config()
const cookieParser=require('cookie-parser')
const userRouter = require('./routes/user')
const cors= require('cors')
const app=express()

require('./config/passport');
const port=process.env.port
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(cookieParser())
app.use(express.json())
app.use(session({
    secret:process.env.secretSession,
    resave:false
}))

//initialize passport
app.use(passport.initialize())
app.use(passport.session())

app.get('/',(req,res)=>{
    res.send("Welcome to my backend application")
})
app.get('/login',(req,res)=>{
    res.send("you need to try again")
})


app.use('/auth',userRouter)
connectdb()
app.listen(port,()=>{
    console.log(`server is running on ${port}`)
})