const passport=require('passport')
const GoogleStrategy=require('passport-google-oauth20').Strategy
const FacebookStrategy=require('passport-facebook').Strategy
const users= require('../models/user')
require('dotenv').config()

//serialize user mean that i store the user id in the session
passport.serializeUser((user,done)=>{
    done(null,user.id)
})

//deserialize the user that mean : retrieve user document 
// from my collection in database using the id stored in the session
passport.deserializeUser(async(userID,done)=>{
try {
  const user=await users.findById(userID)
    if (user) {
    done(null,user)
}
} catch (error) {
    done(error,null)
}
})

passport.use(
    new GoogleStrategy({
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL:"/auth/google/callback"
    },
    async(accessToken,refreshToken,profile,done)=>{
        console.log("profile", profile)
        try {
            const existUser=await users.findOne({provider:'google',providerID:profile.id})
            if (existUser) {
                return done(null,existUser)
            }
            const newUser= new users({
                provider:"google",
                providerID:profile.id,
                name:profile.displayName,
                picture_profile:profile.photos[0].value,
                email:profile.emails[0].value
            })
            await newUser.save()
            return done(null,newUser)
        } catch (error) {
            return done(error,null)
        }
    }
)

)


passport.use(new FacebookStrategy({
    clientID: process.env.FACEBOOK_CLIENT_ID,
    clientSecret:process.env.FACEBOOK_CLIENT_SECRET,
    callbackURL:"/auth/facebook/callback",
    profileFields:['email','profileUrl','photos','name','displayName']
},

async(accessToken,refreshToken,profile,done)=>{
        console.log("profile", profile)
        try {
            const existUser=await users.findOne({provider:'facebook',providerID:profile.id})
            if (existUser) {
                return done(null,existUser)
            }
            const newUser= new users({
                provider:"facebook",
                providerID:profile.id,
                name:profile.displayName,
                picture_profile:profile.photos[0].value,
                email:profile.emails[0].value
            })
            await newUser.save()
            return done(null,newUser)
        } catch (error) {
            return done(error,null)
        }
    }))