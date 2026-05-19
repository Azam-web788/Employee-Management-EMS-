import { Mail, Trash } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import React, { useEffect, useState } from "react";
import { OrbitProgress } from "react-loading-indicators";
import toast from "react-hot-toast";

export default function Myleaves() {
  const [userLeaves, setUserleaves] = useState([]);
  const [loading, setLoading] = useState(false);

  // Dialog state
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function AllLeaves() {
    setLoading(true);
    try {
      const response = await fetch(
        "http://localhost:5000/ems/leave/singleuserLeaves",
        { method: "GET", credentials: "include" }
      );
      const res = await response.json();
      const { leaves } = res;
      setUserleaves(leaves || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    AllLeaves();
  }, []);

  async function handleCreateLeave() {
    if (!title || !description) return;

    setSubmitting(true);
    try {
      const response = await fetch(
        "http://localhost:5000/ems/leave/createleave",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ title, description }),
        }
      );
      const data = await response.json();
      console.log(data);

      AllLeaves(); // refresh leaves
      setOpen(false);
      setTitle("");
      setDescription("");
    } catch (err) {
      console.log(err);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Leaves</h1>
        <Button onClick={() => setOpen(true)}>
          <Mail className="mr-2" /> Create Leave
        </Button>
      </div>

      {/* Loader */}
      {loading && (
        <div className="flex justify-center items-center h-40">
          <OrbitProgress color="#14532d" size="medium" />
        </div>
      )}

      {/* No Data */}
      {!loading && userLeaves.length === 0 && (
        <div className="text-center text-gray-500 mt-10">
          No leaves found
        </div>
      )}

      {/* Leaves Cards */}
      {!loading && userLeaves.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userLeaves.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-700 mb-4">{item.description}</p>

              {/* Status Badge */}
              <span
                className={`inline-block text-xs font-semibold px-3 py-1 rounded-full
                ${
                  item.status === "approved"
                    ? "bg-green-100 text-green-700"
                    : item.status === "rejected"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {item.status || "pending"}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Create Leave Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Leave</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-2">
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-md p-2"
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded-md p-2"
              rows={4}
            />
          </div>

          <DialogFooter className="mt-4 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              className="bg-green-900 hover:bg-green-800"
              onClick={handleCreateLeave}
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
