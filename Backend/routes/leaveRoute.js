import express from "express"
import {AllDep, createDep , deleteDep, editDep} from "../controller/department.js"
import middleware from "../middleware/middleware.js"
import { AllLeaves, approvedLeaves, createLeaves, editLeaves, pendingLeaves, rejectedLeaves, singleLeaves } from "../controller/leaves.js"
const LeaveRoute = express.Router()

LeaveRoute.post("/createleave"  , middleware, createLeaves)
LeaveRoute.get("/singleuserLeaves"  , middleware, singleLeaves)
LeaveRoute.put("/editleave/:id" , editLeaves)
LeaveRoute.get("/getAllLeave" , AllLeaves)
LeaveRoute.get("/getpendingleaves" , pendingLeaves)
LeaveRoute.get("/getapprovedleaves" , approvedLeaves)
LeaveRoute.get("/getrejectedleaves" , rejectedLeaves)
export default LeaveRoute