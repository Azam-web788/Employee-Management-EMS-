import mongoose from "mongoose";

const userSchema = mongoose.Schema({
   name :  {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true,
    },
    role : {
        type : String,
        enums : ["admin" , "employee"],
        default : "employee"
    },
    PhoneNumber : {
        type : String,
    },
    salary : {
        type : Number,
        required : true
    },
    Designation : {
        type : String,
        required : true
    },
    Department : {
        type : String,
        required : true
    },
    DOB : {
        type : String,
        required : true
    },
    image : {
        type : String
    }
})
const User = mongoose.model("user" , userSchema)
export default User