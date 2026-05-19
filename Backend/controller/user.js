import User from "../models/usermodel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import Leaves from "../models/Leavemodel.js";
const register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      PhoneNumber,
      salary,
      Department,
      Designation,
      DOB
    } = req.body;

    // Gmail only regex
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    // 1️⃣ Check all fields
    if (
      !name ||
      !email ||
      !password ||
      !role ||
      !PhoneNumber ||
      !salary ||
      !Department ||
      !Designation || !DOB
    ) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    // 2️⃣ Email validation (only gmail.com)
    if (!gmailRegex.test(email)) {
      return res.status(400).json({
        message: "invalid email address",
        success: false,
      });
    }

    // 3️⃣ Password validation
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters long",
        success: false,
      });
    }

    // 4️⃣ Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: "User already exists",
        success: false,
      });
    }

    // 5️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 6️⃣ Create new user
    const newUser = new User({
      name,
      email,
      role,
      PhoneNumber,
      salary,
      Department,
      Designation,
      password: hashedPassword,
      DOB
    });

    // 7️⃣ Save to database
    await newUser.save();

    // 8️⃣ Success response
    if (role == "admin") {
      return res.status(201).json({
        message: "admin created successfully",
        success: true,
        user: newUser,
      });
    }
     res.status(201).json({
      message: "employee created successfully",
      success: true,
      user: newUser,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server error",
      success: false,
    });
  }
};
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }
    const user = await User.findOne({email})
    if (!user) {
        return res.status(404).json({
            message : "incorrect email or password",
            success : false
        })
    }
    const isPassword =await bcrypt.compare(password , user.password)
    if (!isPassword) {
        return res.status(404).json({
            message : "incorrect email or password",
            success : false
        })
    }
    const token = jwt.sign({email : user.email , password : user.password , id : user._id , role : user.role} , process.env.JWT_SCRET_KEY)
    if (user.role == "admin") {
      return res.cookie("token" , token).status(200).json({
          message : "admin login successfully",
          user,
          success : true
      })
    }
    res.cookie("token" , token).status(200).json({
        message : "employee login successfully",
        user,
        success : true
    })
  } catch (error) {
    console.error(error); // helpful for debugging
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
const logout = async (req , res) => {
    res.cookie("token" , "").status(200).json({
        message : "User logout successfully",
        success : true
    })
}
const editUser = async (req , res) => {
  const {name, email, role, PhoneNumber, salary, Department, Designation, DOB} = req.body;
  const id = req.params.id
  console.log(id);
    try {
      const editUser = await User.findByIdAndUpdate(id , {name , email , role , PhoneNumber , salary , Department , Designation , DOB} , {new : true , runValidators : true})
      if (editUser.role == "admin") {
      return res.status(200).json({
        message : "admin edit successfully",
        editUser,
        success : true
      })
      }
      res.status(200).json({
        message : "employee edit successfully",
        editUser,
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
const deleteUser = async (req , res) => {
  const id = req.params.id
  console.log(id);
    try {
      const deletedUser = await User.findByIdAndDelete(id)
      await Leaves.deleteMany({userid : id})
      if (deleteUser.role == "admin") {
       return res.status(200).json({
          message : "admin delete successfully",
          deletedUser,
          success : true
        })
        
      }
      res.status(200).json({
        message : "employee delete successfully",
        deletedUser,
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
const singleUser = async (req , res) => {
  const id = req.params.id
  try {
    const user = await User.findById(id)
    res.status(200).json({
      user,
      success : true
    })
  } catch (err) {
    res.status(500).json({
      message : err.message,
      success : false
    })
  }
}
const allUsers = async (req , res) => {
  try {
    const users = await User.find()
    const userQuantity = users.length
    res.status(200).json({
      users,
      userQuantity,
      success : true
    })
  } catch (err) {
    res.status(500).json({
      message : err.message,
      success : false
    })
  }
}
export {register , login , logout , editUser , deleteUser , singleUser , allUsers};
