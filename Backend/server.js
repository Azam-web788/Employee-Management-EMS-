import express from "express"
const app = express()
const PORT = 5000
import db from "./mongooseconnection.js"
import cors from "cors"
import router from "./routes/userRoute.js"
import cookieParser from "cookie-parser"
import DepRoute from "./routes/DepRoute.js"
import LeaveRoute from "./routes/leaveRoute.js"
app.use(express.json())
app.use(cookieParser())
const corsCookies = {
  origin: 'http://localhost:5173',
  credentials: true
};
app.use(cors(corsCookies))
// middleware route
app.use("/ems/user" , router)
app.use("/ems/department" , DepRoute)
app.use("/ems/leave" , LeaveRoute)
// test api
app.get("/" , (req , res) =>{
    res.send("<h1>Hello world</h1>")
})

app.listen(PORT , () =>{
    console.log("server is running at localhost" + PORT);
    
})