import { Button } from "../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../components/ui/dialog";
import React, { useEffect, useState } from "react";
import { OrbitProgress } from "react-loading-indicators";

export default function Leaves() {
  const [leaves, setLeaves] = useState([]);
  const [quantity, setQuantity] = useState(0);
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [status, setStatus] = useState("");

  async function Allleaves() {
    try {
      setLoading(true);
      const response = await fetch(
        "http://localhost:5000/ems/leave/getAllleave"
      );
      const res = await response.json();
      const { leave, leavesQuantity } = res;
      setLeaves(leave);
      setQuantity(leavesQuantity);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    Allleaves();
  }, []);

  // Open dialog
  function handleEdit(item) {
    setSelectedLeave(item);
    setStatus(item.status || "pending");
    setOpen(true);
  }

  // Update status (API tum khud connect kar lo)
  async function handleUpdate() {
    try {
      await fetch(
        `http://localhost:5000/ems/leave/editleave/${selectedLeave._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        }
      );

      setOpen(false);
      Allleaves();
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">
          Leaves
          <span className="ml-2 text-sm bg-black text-white px-3 py-1 rounded-full">
            {quantity}
          </span>
        </h1>
      </div>

      {/* Loader */}
      {loading && (
        <div className="flex justify-center items-center h-40">
          <OrbitProgress color="#3b3631" size="medium" />
        </div>
      )}

      {/* Cards */}
      {!loading && leaves.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leaves.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition"
            >
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="text-sm text-gray-500 mb-2">{item.email}</p>

              <p>
                <span className="font-semibold">Title:</span> {item.title}
              </p>

              <p className="text-sm text-gray-700 mb-3">
                <span className="font-semibold">Description:</span>{" "}
                {item.description}
              </p>

              <div className="flex justify-between items-center">
                <span
                  className={`text-sm font-semibold px-3 py-1 rounded-full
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

                <Button
                  className="bg-green-900 hover:bg-green-800"
                  onClick={() => handleEdit(item)}
                >
                  Edit
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Leave Status</DialogTitle>
          </DialogHeader>

          <div className="space-y-3">
            <p className="text-sm">
              <span className="font-semibold">Employee:</span>{" "}
              {selectedLeave?.name}
            </p>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border rounded-md p-2"
            >
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              className="bg-green-900 hover:bg-green-800"
              onClick={handleUpdate}
            >
              Update Status
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {!loading && leaves.length === 0 && (
        <div className="text-center text-gray-500 mt-10">
          No leaves found
        </div>
      )}
    </div>
  );
}
