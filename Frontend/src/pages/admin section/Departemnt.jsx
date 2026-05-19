import React, { useEffect, useState } from "react";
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
import { SquarePen, Trash2, LoaderCircle, Building } from "lucide-react";
import toast from "react-hot-toast";

export default function Department() {
  const [departments, setDepartments] = useState([]);

  const [createOpen, setCreateOpen] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [createData, setCreateData] = useState({ name: "" });

  const [editOpen, setEditOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editLoading, setEditLoading] = useState(false);
  const [editData, setEditData] = useState({ name: "" });

  const fetchDepartments = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/ems/department/allDep"
      );
      const res = await response.json();
      setDepartments(res.department || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleCreateChange = (e) => {
    setCreateData({ ...createData, [e.target.name]: e.target.value });
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      setCreateLoading(true);
      const response = await fetch(
        "http://localhost:5000/ems/department/createDep",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(createData),
        }
      );
      const res = await response.json();
      if (res.success) {
        toast.success(res.message);
        setCreateOpen(false);
        setCreateData({ name: "" });
        fetchDepartments();
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      toast.error("Create failed");
    } finally {
      setCreateLoading(false);
    }
  };

  const deleteDepartment = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/ems/department/deleteDep/${id}`,
        { method: "DELETE" }
      );
      const res = await response.json();

      if (res.success) {
        toast.success(res.message);
        fetchDepartments();
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  const handleEditClick = (dep) => {
    setEditId(dep._id);
    setEditData({ name: dep.name });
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
        `http://localhost:5000/ems/department/editDep/${editId}`,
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
        fetchDepartments();
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      toast.error("Update failed");
    } finally {
      setEditLoading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold mb-4">Departments</h1>

        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild>
            <Button className="bg-red-700 hover:bg-red-700 cursor-pointer">
              <Building /> Create Department
            </Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Department</DialogTitle>
            </DialogHeader>

            <form onSubmit={handleCreateSubmit} className="grid gap-3">
              <Input
                name="name"
                value={createData.name}
                onChange={handleCreateChange}
                placeholder="Department Name"
              />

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

      <div className="overflow-x-auto mt-4">
        <table className="min-w-full border bg-white rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">#</th>
              <th className="px-4 py-2 text-left">Department Name</th>
              <th className="px-4 py-2 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {departments.map((dep, index) => (
              <tr key={dep._id} className="border-t">
                <td className="px-4 py-2">{index + 1}</td>
                <td className="px-4 py-2">{dep.name}</td>
                <td className="px-4 py-2 text-center space-x-2">
                  <button
                    onClick={() => handleEditClick(dep)}
                    className="px-3 py-1 bg-green-500 text-white rounded"
                  >
                    <SquarePen />
                  </button>

                  <button
                    onClick={() => deleteDepartment(dep._id)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    <Trash2 />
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
            <DialogTitle>Edit Department</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleEditSubmit} className="grid gap-3">
            <Input
              name="name"
              value={editData.name}
              onChange={handleEditChange}
              placeholder="Department Name"
            />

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
