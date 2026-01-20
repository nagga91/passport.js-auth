const mongoose=require('mongoose')

const connectdb=async()=>{
    try {
        await mongoose.connect(`mongodb+srv://mohamednagga91:${process.env.database_password}@cluster0.dgdz0wr.mongodb.net/passportJS_Auth?retryWrites=true&w=majority&appName=Cluster0`)
        console.log('database connected')
    } catch (error) {
        console.log('failed to connect to database')
    }
}

module.exports=connectdb