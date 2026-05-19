import { ArrowLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Singleemployee() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
let navigate = useNavigate()
  useEffect(() => {
    async function fetchSingleUser() {
      try {
        const response = await fetch(
          `http://localhost:5000/ems/user/singleUser/${id}`
        );
        const res = await response.json();
        setUser(res.user);
      } catch (error) {
        console.log("Single user error:", error);
      }
    }

    fetchSingleUser();
  }, [id]);

  if (!user) {
    return <p className="p-6">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
        <Button onClick = {() => navigate("/admin/employees")}><ArrowLeft />Go Back</Button>
      <h1 className="text-2xl font-bold mb-6">Employee Details</h1>

      <div className="bg-white rounded-lg shadow-md p-6 max-w-3xl">
        {/* Profile */}
        <div className="flex items-center gap-6 mb-6">
          <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-xl font-bold">
            {user.name?.charAt(0)}
          </div>

          <div>
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-500">{user.Designation || "Employee"}</p>
          </div>
        </div>

        {/* Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-gray-500 text-sm">Email</p>
            <p className="font-medium">{user.email}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Phone</p>
            <p className="font-medium">{user.PhoneNumber}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Department</p>
            <p className="font-medium">{user?.Department}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Date of Birth </p>
            <p className="font-medium">{user.DOB}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Salary </p>
            <p className="font-medium">Rs.{user.salary}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Role </p>
            <p className="font-medium">{user.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
