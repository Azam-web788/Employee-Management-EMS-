import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import toast from "react-hot-toast";
import { LoaderCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { auth } from "../redux/userSlice.js";
import { useDispatch } from "react-redux";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [loading , setLoading] = useState(false)
  const navigate = useNavigate()
  const loginApi = {
    startingPoint: "http://localhost:5000",
    middlewarePoint: "/ems/user",
    endingPoint: "/login",
  };
  const dispatch = useDispatch()
  async function handleSubmit(e) {
    e.preventDefault()
    try {
      setLoading(true)
      const response =await fetch(`${loginApi.startingPoint}${loginApi.middlewarePoint}${loginApi.endingPoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials : "include",
          body: JSON.stringify(form),
        }
      );
      const res = await response.json()
      const {message , success , user} = res
      if (user?.role === "admin") {
        navigate("/admin/dashboard")
      }else{
        navigate("/")
      }
      if (success) {
        toast.success(message)
        dispatch(auth(user))
        console.log(user);
        setForm({
          email: "",
          password: "",
        })
      }
      if (success == false) {
        toast.error(message)
      }
    } catch (err) {
      console.log(err);
      toast.error(err.message)
    }finally{
      setLoading(false)
    }
  }
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  console.log(form);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-5xl bg-white shadow-xl rounded-2xl overflow-hidden">
        {/* LEFT SIDE (Brand / Info) */}
        <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-10">
          <h1 className="text-4xl font-bold mb-4">Welcome Back 👋</h1>
          <p className="text-lg text-center max-w-sm">
            Login to manage your leaves, track approvals, and stay connected
            with your team.
          </p>
        </div>

        {/* RIGHT SIDE (Login Form) */}
        <div className="flex items-center justify-center p-8">
          <Card className="w-full max-w-md border-none shadow-none">
            <CardHeader>
              <CardTitle className="text-2xl">Login</CardTitle>
              <CardDescription>
                Enter your credentials to access your account
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    value={form.email}
                    type="email"
                    placeholder="you@example.com"
                    onChange={handleChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    name="password"
                    value={form.password}
                    placeholder="••••••••"
                    onChange={handleChange}
                  />
                </div>

                <Button type = "submit" disabled = {loading} className="w-full mt-4 bg-blue-800 hover:bg-blue-800">
                  {loading ? <LoaderCircle className = "animate-spin" /> : "Login"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
