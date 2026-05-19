import Department from "../models/departmentmodel.js"

const createDep = async (req , res) => {
    const {name} = req.body
    try {
        const existingDepartment = await Department.findOne({name})
        if (existingDepartment) {
           return res.status(400).json({
                message : "department already existed",
                success : false
            })
        }
        const department = await Department({name})
        department.save()
        res.status(200).json({
            message : "department created successfully",
            department,
            success : true
        })
    } catch (err) {
        res.status(500).json({
            message : err.message,
            success : false
        })
        console.log(err);
    }
}
const editDep = async (req , res) => {
    const {name} = req.body
    const id = req.params.id
    try {
        const editedDepartment = await Department.findByIdAndUpdate( id, {name} , {new : true, runValidators : true})
        res.status(200).json({
            message : "department edited successfully",
            editedDepartment,
            success : true
        })
    } catch (err) {
        res.status(500).json({
            message : err.message,
            success : false
        })
        console.log(err);
    }
}
const deleteDep = async (req , res) => {
    const id = req.params.id
    try {
        const deleteDepartment = await Department.findByIdAndDelete( id )
        res.status(200).json({
            message : "department deleted successfully",
            deleteDepartment,
            success : true
        })
    } catch (err) {
        res.status(500).json({
            message : err.message,
            success : false
        })
        console.log(err);
    }
}
const AllDep = async (req ,res) => {
    try {
        const department = await Department.find()
        const departmentQuantity = department.length
        res.status(200).json({
            department,
            departmentQuantity,
            success : true
        })
    } catch (err) {
        res.status(500).json({
            message : err.message,
            success : false
        })
        console.log(err);
    }
    
}
export {createDep , editDep, deleteDep , AllDep}