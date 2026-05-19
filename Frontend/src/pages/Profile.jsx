import React from "react";
import { useSelector } from "react-redux";

export default function Profile() {
  const user = useSelector((state) => state.app.user);

  if (!user) {
    return <p className="text-gray-500">User not found</p>;
  }

  return (
    <div className="max-w-xl bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-4">Profile</h2>

      <div className="space-y-3">
        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Name</span>
          <span className="font-medium">{user.name}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Email</span>
          <span className="font-medium">{user.email}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Role</span>
          <span className="font-medium capitalize">{user.role}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Phone</span>
          <span className="font-medium">
            {user?.PhoneNumber || "N/A"}
          </span>
        </div>
      </div>
    </div>
  );
}
