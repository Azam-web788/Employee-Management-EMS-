import { Users, CalendarCheck, Mail, XCircle, CheckCircle, Clock, Building } from "lucide-react";
import StatCard from "../../component/statCard";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [employeeValue, setEmployeeValue] = useState(0);
  const [departmentValue, setDepartmentValue] = useState(0);
  const [leaveValue, setLeaveValue] = useState(0);
  const [approvedValue, setApprovedValue] = useState(0);
  const [rejectedValue, setRejectedValue] = useState(0);
  const [pendingValue, setPendingValue] = useState(0);

  const allEmployees = { url: "http://localhost:5000/ems/user/allUsers" };
  const allDepartments = { url: "http://localhost:5000/ems/department/allDep" };
  const allLeaves = { url: "http://localhost:5000/ems/leave/getAllleave" };
  const pendingLeaves = {url : "http://localhost:5000/ems/leave/getpendingleaves"}
  const approvedLeaves = {url : "http://localhost:5000/ems/leave/getapprovedleaves"}
  const rejectedLeaves = {url : "http://localhost:5000/ems/leave/getrejectedleaves"}
  useEffect(() => {
    async function fetchAllDepartments() {
      try {
        const response = await fetch(allDepartments.url);
        const res = await response.json();
        const { departmentQuantity } = res;
        setDepartmentValue(departmentQuantity || 0);
      } catch (error) {
        console.error("Departments API error:", error);
      }
    }

    async function fetchAllLeaves() {
      try {
        const response = await fetch(allLeaves.url);
        const res = await response.json();
        const { leavesQuantity } = res;
        setLeaveValue(leavesQuantity);
      } catch (error) {
        console.error("Leaves API error:", error);
      }
    }
    async function fetchPendingleaves() {
      try {
        const response = await fetch(pendingLeaves.url);
        const res = await response.json();
        console.log(res);
        const { pendingLeavesquantity } = res;
        setPendingValue(pendingLeavesquantity);
      } catch (error) {
        console.error("Leaves API error:", error);
      }
    }
    async function fetchRejectedleaves() {
      try {
        const response = await fetch(rejectedLeaves.url);
        const res = await response.json();
        console.log(res);
        
        const { rejectedLeavesquantity } = res;
        setRejectedValue(rejectedLeavesquantity || 0);
      } catch (error) {
        console.error("Leaves API error:", error);
      }
    }
    async function fetchApprovedleaves() {
      try {
        const response = await fetch(approvedLeaves.url);
        const res = await response.json();
        console.log(res);
        const { approvedLeavesquantity } = res;
        setApprovedValue(approvedLeavesquantity || 0);
      } catch (error) {
        console.error("Leaves API error:", error);
      }
    }

    async function fetchAllEmployees() {
      try {
        const response = await fetch(allEmployees.url);
        const res = await response.json();
        console.log(res);
        const { userQuantity } = res;
        setEmployeeValue(userQuantity || 0);
      } catch (error) {
        console.error("Employees API error:", error);
      }
    }

    fetchAllDepartments();
    fetchAllLeaves();
    fetchApprovedleaves();
    fetchPendingleaves();
    fetchRejectedleaves();
    fetchAllEmployees();
  }, []);

  const cardsData = [
    { title: "Total Employees", value: employeeValue, icon: Users, className: "bg-blue-100" },
    { title: "Departments", value: departmentValue, icon: Building , className: "bg-green-100" },
    { title: "Leaves", value: leaveValue, icon: Mail, className: "bg-orange-100" },
  ];
  const leaveSection = [
  {
    title: "Pending Leaves",
    value: pendingValue,
    icon: Clock,
    className: "bg-yellow-100",
  },
  {
    title: "Approved Leaves",
    value: approvedValue,
    icon: CheckCircle,
    className: "bg-green-100",
  },
  {
    title: "Rejected Leaves",
    value: rejectedValue,
    icon: XCircle,
    className: "bg-red-100",
  },
];

  return (
  <div className="p-6 bg-gray-100 min-h-screen">
    <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>

    {/* Top Cards */}
    <div className="flex flex-wrap gap-4 mb-10">
      {cardsData.map(({ title, value, icon, className }) => (
        <div key={title} className="flex-1 min-w-[200px]">
          <StatCard
            title={title}
            value={value}
            icon={icon}
            className={className}
          />
        </div>
      ))}
    </div>

    {/* Leaves Heading */}
    <h2 className="text-xl font-semibold mb-4">Leaves Summary</h2>

    {/* Leaves Cards */}
    <div className="flex flex-wrap gap-4">
      {leaveSection.map(({ title, value, icon, className }) => (
        <div key={title} className="flex-1 min-w-[200px]">
          <StatCard
            title={title}
            value={value}
            icon={icon}
            className={className}
          />
        </div>
      ))}
    </div>
  </div>
);
}
