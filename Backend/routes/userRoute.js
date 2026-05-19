import express from "express"
import {allUsers, deleteUser, editUser, login, logout, register, singleUser} from "../controller/user.js"
const router = express.Router()

router.post("/create" , register)
router.post("/login" , login)
router.get("/logout" , logout)
router.put("/editUser/:id" , editUser)
router.delete("/deleteUser/:id" , deleteUser)
router.get("/singleUser/:id" , singleUser)
router.get("/allUsers" , allUsers)
export default router