import mongoose from "mongoose";

const departmentSchema = mongoose.Schema({
    name : {
        type : String,
        required : true
    }
})

const Department = mongoose.model("departments" , departmentSchema)
export default Department