import express from "express"
import {AllDep, createDep , deleteDep, editDep} from "../controller/department.js"
const DepRoute = express.Router()

DepRoute.post("/createDep" , createDep)
DepRoute.put("/editDep/:id" , editDep)
DepRoute.delete("/deleteDep/:id" , deleteDep)
DepRoute.get("/allDep" , AllDep)
export default DepRoute