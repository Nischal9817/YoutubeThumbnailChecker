import mongoose from 'mongoose'
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    username: {type:String,required:true},
    channel: {type:String,required:true},
    email: { type: String, required: true, unique: true },
    password: {type: String, required: true},
    image: {type:String}
    // userType: { type: String, enum: ['user', 'hotelUser'], default: 'user' },
    
})
userSchema.pre("save", async function (next) {
    if(this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 8)
    }    
    next();
})
const User = mongoose.model("User", userSchema)
export default User