import mongoose from "mongoose";

const leaveSchema = mongoose.Schema({
    name : {
        type : String
    },
    email : {
        type : String
    },
    title : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    status: {                     // role → status (better naming)
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending"
    },
    userid : {
        type : String
    }
})

const Leaves = mongoose.model("leaves" , leaveSchema)
export default Leaves