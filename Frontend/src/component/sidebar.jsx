import { Separator } from '../components/ui/separator';
import { persistor } from '../redux/store.js';
import { auth } from '../redux/userSlice.js';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'

export default function Sidebar() {
    const user = useSelector(use => use.app.user)
    const logoutApi = {
    startingPoint: "http://localhost:5000",
    middlewarePoint: "/ems/user",
    endingPoint: "/logout",
  };
  const navigate = useNavigate()
  const dispatch = useDispatch()
    async function logout() {
      try {
        const response = await fetch(`${logoutApi.startingPoint}${logoutApi.middlewarePoint}${logoutApi.endingPoint}` , {
          method : "GET",
          credentials : "include"
        })
        const res = await response.json()
        const {message , success} = res
        if (success) {
          toast.success(message)
          dispatch(auth(null))
          await persistor.purge()
          navigate("/login")
        }
      } catch (err) {
        toast.error(err.message)
        console.log(err);
      }
    }
  return (
      <aside className="h-screen w-64 border-r bg-white px-4 py-6">
      {/* Sidebar Title */}
      <h2 className="mb-6 text-xl font-semibold">
        Employee section
      </h2>

      <div className="space-y-2">
        {user.role === "admin" ? (
            <div>
        <Link to="/admin/dashboard"><div className="rounded-md px-3 py-2 hover:bg-gray-100 cursor-pointer">
          Dashboard
        </div></Link>

        <Link to="/admin/employees"><div className="rounded-md px-3 py-2 hover:bg-gray-100 cursor-pointer">
          employees
        </div></Link>

        <Link to="/admin/leaves"><div className="rounded-md px-3 py-2 hover:bg-gray-100 cursor-pointer">
          leaves
        </div></Link>
        <Link to="/admin/department"><div className="rounded-md px-3 py-2 hover:bg-gray-100 cursor-pointer">
          Department
        </div></Link>
        <Separator />
       <Link to="/admin/profile"><div className="rounded-md px-3 py-2 hover:bg-gray-100 cursor-pointer">
          Profile
        </div>
        </Link>
        <Link to="/admin/myleaves"><div className="rounded-md px-3 py-2 hover:bg-gray-100 cursor-pointer">
          my leaves
        </div></Link>

        <div onClick={logout} className="rounded-md px-3 py-2 hover:bg-gray-100 cursor-pointer">
          Logout
        </div>
        </div>
        ) : (
            <div>
       <Link to="profile"> <div className="rounded-md px-3 py-2 hover:bg-gray-100 cursor-pointer">
          Profile
        </div></Link>

        <Link to="myleaves"><div className="rounded-md px-3 py-2 hover:bg-gray-100 cursor-pointer">
          my leaves
        </div></Link>

        <div onClick={logout} className="rounded-md px-3 py-2 hover:bg-gray-100 cursor-pointer">
          Logout
        </div>
            </div>
        )}
      </div>
    </aside>

  )
}
