import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Eye, LoaderCircle, SquarePen, Trash2, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function CreateEmployee() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [employeeQuantity, setEmployeeQuantity] = useState(0);

  const navigate = useNavigate();

  const [createLoading, setCreateLoading] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [deleteLoadingId, setDeleteLoadingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    PhoneNumber: "",
    DOB: "",
    Designation: "",
    salary: "",
    role: "employee",
    Department: "",
  });

  const [editOpen, setEditOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    email: "",
    PhoneNumber: "",
    Designation: "",
    salary: "",
    role: "employee",
    Department: "",
  });

  const fetchEmployees = async () => {
    const res = await fetch("http://localhost:5000/ems/user/allUsers");
    const data = await res.json();
    setEmployees(data.users || []);
    setEmployeeQuantity(data.userQuantity || 0);
  };

  const fetchDepartments = async () => {
    const res = await fetch("http://localhost:5000/ems/department/allDep");
    const data = await res.json();
    setDepartments(data.department || []);
  };

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setCreateLoading(true);

      const response = await fetch("http://localhost:5000/ems/user/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const res = await response.json();
      if (res.success) {
        toast.success(res.message);
        fetchEmployees();
      } else {
        toast.error(res.message);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setCreateLoading(false);
    }
  };

  const deleteUser = async (id) => {
    try {
      setDeleteLoadingId(id);

      const response = await fetch(
        `http://localhost:5000/ems/user/deleteUser/${id}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        }
      );

      const res = await response.json();
      if (res.success) {
        toast.success(res.message);
        fetchEmployees();
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setDeleteLoadingId(null);
    }
  };

  const handleEditClick = (emp) => {
    setEditId(emp._id);
    setEditData({
      name: emp.name,
      email: emp.email,
      PhoneNumber: emp.PhoneNumber,
      Designation: emp.Designation,
      salary: emp.salary,
      role: emp.role,
      Department: emp.Department,
    });
    setEditOpen(true);
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      setEditLoading(true);

      const response = await fetch(
        `http://localhost:5000/ems/user/editUser/${editId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editData),
        }
      );

      const res = await response.json();
      if (res.success) {
        toast.success(res.message);
        setEditOpen(false);
        fetchEmployees();
      } else {
        toast.error(res.message);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setEditLoading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">
          Employees ({employeeQuantity})
        </h1>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-800 text-white">
              <User /> Create Employee
            </Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Employee</DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="grid gap-3">
              <Input name="name" placeholder="Name" onChange={handleChange} />
              <Input name="email" placeholder="Email" onChange={handleChange} />
              <Input
                name="password"
                type="password"
                placeholder="Password"
                onChange={handleChange}
              />
              <Input
                name="PhoneNumber"
                placeholder="Phone Number"
                onChange={handleChange}
              />
              <Input name="DOB" type="date" onChange={handleChange} />
              <Input
                name="Designation"
                placeholder="Designation"
                onChange={handleChange}
              />
              <Input
                name="salary"
                placeholder="Salary"
                onChange={handleChange}
              />

              <select
                name="role"
                onChange={handleChange}
                className="border rounded px-2 py-1"
              >
                <option value="employee">Employee</option>
                <option value="admin">Admin</option>
              </select>

              <select
                name="Department"
                onChange={handleChange}
                className="border rounded px-2 py-1"
              >
                <option value="">Select Department</option>
                {departments.map((dep) => (
                  <option key={dep._id} value={dep.name}>
                    {dep.name}
                  </option>
                ))}
              </select>

              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>

                <Button type="submit" disabled={createLoading}>
                  {createLoading ? (
                    <LoaderCircle className="animate-spin" />
                  ) : (
                    "Create"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border bg-white rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Phone</th>
              <th className="px-4 py-2 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id} className="border-t">
                <td className="px-4 py-2">{emp.name}</td>
                <td className="px-4 py-2">{emp.email}</td>
                <td className="px-4 py-2">{emp.PhoneNumber}</td>
                <td className="px-4 py-2 text-center space-x-2">
                  <button
                    onClick={() =>
                      navigate(`/admin/singleEmployee/${emp._id}`)
                    }
                    className="px-3 py-1 bg-blue-500 text-white rounded"
                  >
                    <Eye />
                  </button>

                  <button
                    onClick={() => handleEditClick(emp)}
                    className="px-3 py-1 bg-green-500 text-white rounded"
                  >
                    <SquarePen />
                  </button>

                  <button
                    onClick={() => deleteUser(emp._id)}
                    disabled={deleteLoadingId === emp._id}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    {deleteLoadingId === emp._id ? (
                      <LoaderCircle className="animate-spin" />
                    ) : (
                      <Trash2 />
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit Employee</DialogTitle>
    </DialogHeader>

    <form onSubmit={handleEditSubmit} className="grid gap-3">
      <Input
        name="name"
        value={editData.name}
        onChange={handleEditChange}
        placeholder="Name"
      />
      <Input
        name="email"
        value={editData.email}
        onChange={handleEditChange}
        placeholder="Email"
      />
      <Input
        name="PhoneNumber"
        value={editData.PhoneNumber}
        onChange={handleEditChange}
        placeholder="Phone Number"
      />
      <Input
        name="Designation"
        value={editData.Designation}
        onChange={handleEditChange}
        placeholder="Designation"
      />
      <Input
        name="salary"
        value={editData.salary}
        onChange={handleEditChange}
        placeholder="Salary"
      />

      {/* Role select */}
      <select
        name="role"
        value={editData.role}
        onChange={handleEditChange}
        className="border rounded px-2 py-1"
      >
        <option value="employee">Employee</option>
        <option value="admin">Admin</option>
      </select>

      {/* Department select */}
      <select
        name="Department"
        value={editData.Department}
        onChange={handleEditChange}
        className="border rounded px-2 py-1"
      >
        <option value="">Select Department</option>
        {departments.map((dep) => (
          <option key={dep._id} value={dep.name}>
            {dep.name}
          </option>
        ))}
      </select>

      <DialogFooter>
        <DialogClose asChild>
          <Button variant="outline">Cancel</Button>
        </DialogClose>

        <Button type="submit" disabled={editLoading}>
          {editLoading ? (
            <LoaderCircle className="animate-spin" />
          ) : (
            "Update"
          )}
        </Button>
      </DialogFooter>
    </form>
  </DialogContent>
</Dialog>

    </div>
  );
}
