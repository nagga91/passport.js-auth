const mongoose=require('mongoose')

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    provider:String, // "google","facebook"
    providerID:String, // "google_id"
    picture_profile:String
})

const users= mongoose.model("users",userSchema)

module.exports= users
