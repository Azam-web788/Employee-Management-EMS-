import Leaves from "../models/Leavemodel.js"
import User from "../models/usermodel.js"

const createLeaves = async (req , res) => {
    const {title , description} = req.body
    const userId = req.userId
    try {
        const user = await User.findById({_id : userId})
        if (!title || !description) {
           return res.status(405).json({
                message : "all fields are required",
                success : false
            })
        }
        const leave = await Leaves({
            name : user.name,
            email : user.email,
            title,
            description,
            userid : userId
        })
        leave.save()
        res.status(200).json({
            message : "leaves created successfully",
            leave,
            success : false
        })
    } catch (err) {
        res.status(500).json({
            message : err.message,
            success : false
        })        
    }
}
const editLeaves = async (req , res) => {
    const id = req.params.id
    const {status} = req.body
    try {
        const leave = await Leaves.findByIdAndUpdate(id , {status} , {new : true, runValidators : true})
        if (!leave) {
            res.status(404).json({
                message : "leave not found",
                success : false
            })
        }
        res.status(200).json({
            message : "leave update successfully",
            leave,
            success : true
        })
    } catch (err) {
       console.log(err);
        res.status(500).json({
            message : err.message,
            success : false
        })
    }
}
const AllLeaves = async (req ,res) => {
    const leave = await Leaves.find()
    const leavesQuantity = leave.length
    res.status(200).json({
        leave,
        leavesQuantity
    })
}
const pendingLeaves = async (req , res) => {
    const pendingLeaves = await Leaves.find({status : "pending"})
    const pendingLeavesquantity = pendingLeaves.length
    res.status(200).json({
        message : "pending Leaves",
        pendingLeaves,
        pendingLeavesquantity,
        success : true
    })
}
const approvedLeaves = async (req , res) => {
    const approvedLeaves = await Leaves.find({status : "approved"})
    const approvedLeavesquantity = approvedLeaves.length
    res.status(200).json({
        message : "approved Leaves",
        approvedLeaves,
        approvedLeavesquantity,
        success : true
    })
}
const rejectedLeaves = async (req , res) => {
    const rejectedLeaves = await Leaves.find({status : "rejected"})
    const rejectedLeavesquantity = rejectedLeaves.length
    res.status(200).json({
        message : "rejected Leaves",
        rejectedLeaves,
        rejectedLeavesquantity,
        success : true
    })
}
const singleLeaves = async (req , res) => {
    const userId = req.userId
    const leaves = await Leaves.find({userid : userId})
    if (!leaves) {
        res.status(400).json({
            message : "no data found",
            success : false
        })
    }
    const leavesQuantity = leaves.length
    res.status(200).json({
        message : "leaves",
        leaves,
        leavesQuantity,
        success : true
    })
}
export {createLeaves , editLeaves , AllLeaves , pendingLeaves , approvedLeaves , rejectedLeaves , singleLeaves}