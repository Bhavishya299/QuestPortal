import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import * as XLSX from "xlsx";

import { saveAs } from "file-saver";
import DashboardLayout from "../../layouts/DashboardLayout";

import {
  getGoals,
  subscribeGoals,
  updateGoal
} from "../../services/goalService";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis
} from "recharts";

function AdminDashboard() {

  const [goals, setGoals] = useState([]);
const [reminders, setReminders] =
  useState([]);

const [escalationLogs, setEscalationLogs] =
  useState([]);
  const [users, setUsers] =
    useState([]);

  const [activities, setActivities] =
    useState([]);
  const [search, setSearch] =
    useState("");

  const [filterStatus, setFilterStatus] =
    useState("All");
  // FETCH GOALS

  const fetchGoals = async () => {

    try {

      const data = await getGoals();

      setGoals(data);

    }

    catch (error) {

      console.log(error);

      toast.error("Failed to fetch goals");

    }
  };



  useEffect(() => {

    const unsubscribe =

      subscribeGoals((data) => {

        setGoals(data);

      });





    return () => unsubscribe();

  }, []);
  useEffect(() => {

    setUsers([

      {
        id: 1,
        name: "Rahul Sharma",
        role: "Employee",
        active: true
      },

      {
        id: 2,
        name: "Priya Verma",
        role: "Manager",
        active: true
      },

      {
        id: 3,
        name: "Amit Singh",
        role: "Employee",
        active: false
      }

    ]);

  }, []);

  useEffect(() => {

    const generatedActivities = [];





    goals.forEach((goal) => {




      // APPROVED

      if (goal.status === "Approved") {

        generatedActivities.push({

          id:
            goal.id + "-approved",

          message:
            `"${goal.title}" approved by manager`,

          type: "success"

        });

      }






      // RETURNED

      if (goal.status === "Returned") {

        generatedActivities.push({

          id:
            goal.id + "-returned",

          message:
            `"${goal.title}" returned for revision`,

          type: "error"

        });

      }






      // COMPLETED

      if (
        goal.checkInStatus ===
        "Completed"
      ) {

        generatedActivities.push({

          id:
            goal.id + "-completed",

          message:
            `"${goal.title}" quarterly check-in completed`,

          type: "info"

        });

      }

    });





    setActivities(
      generatedActivities
    );

  }, [goals]);

useEffect(() => {

  const generatedReminders = [];





  goals.forEach((goal) => {




    // NOT SUBMITTED

    if (!goal.submitted) {

      generatedReminders.push({

        id:
          goal.id + "-submit",

        message:
          `"${goal.title}" has not been submitted.`,

        type: "warning"

      });

    }






    // PENDING APPROVAL

    if (
      goal.submitted &&
      !goal.approved
    ) {

      generatedReminders.push({

        id:
          goal.id + "-approval",

        message:
          `"${goal.title}" awaiting manager approval.`,

        type: "info"

      });

    }






    // CHECK-IN INCOMPLETE

    if (
      goal.approved &&
      goal.checkInStatus !==
      "Completed"
    ) {

      generatedReminders.push({

        id:
          goal.id + "-checkin",

        message:
          `"${goal.title}" quarterly check-in pending.`,

        type: "error"

      });

    }

  });





  setReminders(
    generatedReminders
  );





  const logs =
    generatedReminders.map(

      (reminder) => ({

        id:
          reminder.id,

        message:
          reminder.message,

        severity:
          reminder.type,

        createdAt:
          new Date().toLocaleString()

      })

    );





  setEscalationLogs(logs);

}, [goals]);

  // STATS

  const totalGoals = goals.length;





  const approvedGoals =

    goals.filter(
      goal => goal.status === "Approved"
    ).length;





  const pendingGoals =

    goals.filter(
      goal => goal.status !== "Approved"
    ).length;





  const completionRate =

    totalGoals > 0

      ? (
        (approvedGoals / totalGoals) * 100
      ).toFixed(0)

      : 0;
      const managerAnalytics = [

  {
    name: "Priya Verma",

    approvals: 18,

    completion: 92
  },

  {
    name: "Rahul Sharma",

    approvals: 14,

    completion: 76
  },

  {
    name: "Amit Singh",

    approvals: 10,

    completion: 61
  }

];
const orgHierarchy = [

  {

    department:
      "Sales",

    manager:
      "Priya Verma",

    employees: 6

  },

  {

    department:
      "Technology",

    manager:
      "Rahul Sharma",

    employees: 8

  },

  {

    department:
      "Operations",

    manager:
      "Amit Singh",

    employees: 4

  }

];
  const returnedGoals =

    goals.filter(
      goal =>
        goal.status === "Returned"
    ).length;





  const completedCheckins =

    goals.filter(
      goal =>
        goal.checkInStatus ===
        "Completed"
    ).length;





  const organizationHealth =

    totalGoals > 0

      ? Math.round(
        (
          (
            approvedGoals +
            completedCheckins
          ) / (totalGoals * 2)
        ) * 100
      )

      : 0;

  const systemAlerts = [];





  if (pendingGoals >= 5) {

    systemAlerts.push({

      id: "pending",

      message:
        "High number of pending goals awaiting approval.",

      type: "warning"

    });
  }





  if (returnedGoals >= 3) {

    systemAlerts.push({

      id: "returned",

      message:
        "Multiple goals were returned for revision.",

      type: "error"

    });
  }





  const inactiveUsers =

    users.filter(
      user => !user.active
    ).length;





  if (inactiveUsers > 0) {

    systemAlerts.push({

      id: "inactive",

      message:
        `${inactiveUsers} inactive user accounts detected.`,

      type: "info"

    });
  }

  const submittedGoals =

    goals.filter(
      goal => goal.submitted === true
    ).length;









  const pendingCheckins =

    goals.filter(
      goal =>
        goal.checkInStatus !== "Completed"
    ).length;

  const statusData = [

    {
      name: "Approved",
      value: approvedGoals
    },

    {
      name: "Pending",
      value: pendingGoals
    }

  ];





  const progressData = goals.map(goal => ({

    name:
      goal.title?.slice(0, 8) || "Goal",

    progress:
      Number(goal.progress || 0)

  }));

  const COLORS = [

    "#22c55e",
    "#eab308"

  ];
  const toggleUserStatus = (id) => {

    const updatedUsers = users.map(user =>

      user.id === id

        ? {
          ...user,
          active: !user.active
        }

        : user
    );





    setUsers(updatedUsers);





    toast.success(
      "User status updated"
    );
  };
  const updateUserRole = (

    id,
    newRole

  ) => {

    const updatedUsers = users.map(user =>

      user.id === id

        ? {
          ...user,
          role: newRole
        }

        : user
    );





    setUsers(updatedUsers);





    toast.success(
      "User role updated"
    );
  };
  const filteredGoals = goals.filter((goal) => {

    const matchesSearch =

      goal.title
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        );





    const matchesFilter =

      filterStatus === "All"

        ? true

        : goal.status === filterStatus;





    return (
      matchesSearch &&
      matchesFilter
    );
  });
  // EXPORT CSV

  const exportCSV = () => {

    const headers = [
      "Title",
      "Weightage",
      "Status",
      "Progress"
    ];




    const rows = goals.map(goal => [

      goal.title,

      goal.weightage,

      goal.status,

      goal.progress || 0

    ]);





    let csvContent =

      "data:text/csv;charset=utf-8,"
      + [headers, ...rows]

        .map(e => e.join(","))

        .join("\n");





    const encodedUri =
      encodeURI(csvContent);




    const link =
      document.createElement("a");




    link.setAttribute(
      "href",
      encodedUri
    );




    link.setAttribute(
      "download",
      "goal-report.csv"
    );




    document.body.appendChild(link);

    link.click();
  };

const exportExcel = () => {

  const exportData = goals.map((goal) => ({

    Title:
      goal.title,

    ThrustArea:
      goal.thrustArea,

    Status:
      goal.status,

    Weightage:
      goal.weightage,

    Progress:
      `${goal.progress || 0}%`,

    CheckIn:
      goal.checkInStatus ||

      "Not Started",

    Shared:
      goal.shared
        ? "Yes"
        : "No",

    CreatedAt:
      goal.createdAt
        ? new Date(
            goal.createdAt
          ).toLocaleDateString()
        : "-"

  }));





  const worksheet =
    XLSX.utils.json_to_sheet(
      exportData
    );





  const workbook =
    XLSX.utils.book_new();





  XLSX.utils.book_append_sheet(

    workbook,

    worksheet,

    "Governance Report"

  );





  const excelBuffer =
    XLSX.write(workbook, {

      bookType: "xlsx",

      type: "array"

    });





  const data = new Blob(

    [excelBuffer],

    {

      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8"

    }

  );





  saveAs(

    data,

    "QuestFlow_Report.xlsx"

  );

};



  // UNLOCK GOAL

  const handleUnlockGoal = async (goalId) => {

    try {

      await updateGoal(goalId, {

        locked: false,

        approved: false,

        submitted: false,

        status: "Returned"

      });




      toast.success(
        "Goal unlocked successfully"
      );

      fetchGoals();

    }

    catch (error) {

      console.log(error);

      toast.error(
        "Failed to unlock goal"
      );

    }
  };





  return (

    <DashboardLayout title="Admin Dashboard">




      {/* TOP STATS */}

      <div className="grid grid-cols-5 gap-6">




        {/* TOTAL */}

        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 rounded-3xl shadow-2xl">

          <p className="text-white/70 text-sm">
            Total Goals
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            {totalGoals}
          </h2>

        </div>





        {/* APPROVED */}

        <div className="bg-[#111827] border border-white/10 p-6 rounded-3xl shadow-2xl">

          <p className="text-gray-400 text-sm">
            Approved
          </p>

          <h2 className="text-5xl font-black text-green-400 mt-4">
            {approvedGoals}
          </h2>

        </div>





        {/* RETURNED */}

        <div className="bg-[#111827] border border-white/10 p-6 rounded-3xl shadow-2xl">

          <p className="text-gray-400 text-sm">
            Returned
          </p>

          <h2 className="text-5xl font-black text-red-400 mt-4">
            {returnedGoals}
          </h2>

        </div>





        {/* COMPLETED */}

        <div className="bg-[#111827] border border-white/10 p-6 rounded-3xl shadow-2xl">

          <p className="text-gray-400 text-sm">
            Completed
          </p>

          <h2 className="text-5xl font-black text-yellow-400 mt-4">
            {completedCheckins}
          </h2>

        </div>





        {/* HEALTH */}

        <div className="bg-[#111827] border border-white/10 p-6 rounded-3xl shadow-2xl">

          <p className="text-gray-400 text-sm">
            Org Health
          </p>

          <h2 className="text-5xl font-black text-cyan-400 mt-4">
            {organizationHealth}%
          </h2>

        </div>

      </div>




      {/* MAIN PANEL */}

      <div className="bg-[#0b1220] border border-white/10 rounded-[30px] overflow-hidden shadow-2xl">




        {/* HEADER */}

        <div className="p-8 border-b border-white/10 flex items-center justify-between">

          <div>

            <h2 className="text-3xl font-black text-white">
              Organization Analytics
            </h2>

            <p className="text-gray-400 mt-2">
              Enterprise goal tracking and governance overview
            </p>

          </div>





          <button
            onClick={exportCSV}

            className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-4 rounded-2xl font-semibold shadow-2xl hover:scale-[1.03] transition-all"
          >
            Export CSV Report
          </button>

<button
  onClick={exportExcel}

  className="
    bg-gradient-to-r
    from-green-600
    to-emerald-500
    hover:scale-105
    transition-all
    text-white
    px-6 py-4
    rounded-2xl
    font-bold
    shadow-xl
  "
>

  Export Excel

</button>
        </div>





        {/* GOAL MANAGEMENT */}

        <div className="mx-8 mt-10 mb-8 bg-[#111827] border border-white/10 rounded-[30px] overflow-hidden shadow-2xl">




          {/* HEADER */}

          <div className="p-8 border-b border-white/10 flex items-center justify-between">

            <div>

              <h2 className="text-3xl font-black text-white">
                Goal Governance Center
              </h2>

              <p className="text-gray-400 mt-2">
                Manage approvals, locked goals and workflow governance
              </p>

            </div>





            <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-5 py-3 rounded-2xl font-semibold">
              Governance Panel
            </div>

          </div>





          {/* TABLE */}

          <div className="overflow-x-auto">

            <table className="w-full">




              <thead className="bg-white/5">

                <tr>

                  <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                    Goal
                  </th>

                  <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                    Status
                  </th>

                  <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                    Governance
                  </th>

                  <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                    Actions
                  </th>

                </tr>

              </thead>





              <tbody>

                {goals.map((goal) => (

                  <tr
                    key={goal.id}
                    className="border-b border-white/5 hover:bg-white/[0.03] transition-all"
                  >




                    {/* GOAL */}

                    <td className="py-6 px-8">

                      <div className="flex items-center gap-4">

                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white font-black text-lg shadow-xl">
                          G
                        </div>





                        <div>

                          <p className="font-bold text-white text-lg">
                            {goal.title}
                          </p>

                          <p className="text-gray-400 text-sm mt-1">
                            {goal.thrustArea}
                          </p>

                        </div>

                      </div>

                    </td>





                    {/* STATUS */}

                    <td className="py-6 px-8">

                      <span
                        className={`
                  px-5 py-3 rounded-2xl text-sm font-bold

                  ${goal.status === "Approved"
                            ? "bg-green-500/20 text-green-400 border border-green-500/20"
                            : goal.status === "Returned"
                              ? "bg-red-500/20 text-red-400 border border-red-500/20"
                              : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/20"
                          }
                `}
                      >

                        {goal.status}

                      </span>

                    </td>





                    {/* GOVERNANCE */}

                    <td className="py-6 px-8">

                      <div className="flex items-center gap-3">

                        <div
                          className={`
                    w-3 h-3 rounded-full

                    ${goal.locked
                              ? "bg-red-500"
                              : "bg-green-500"
                            }
                  `}
                        />

                        <span className="text-white font-medium">

                          {goal.locked
                            ? "Locked"
                            : "Editable"
                          }

                        </span>

                      </div>

                    </td>





                    {/* ACTIONS */}

                    <td className="py-6 px-8">

                      {goal.locked ? (

                        <button
                          onClick={() =>
                            handleUnlockGoal(goal.id)
                          }

                          className="bg-gradient-to-r from-red-600 to-pink-500 text-white px-6 py-3 rounded-2xl font-semibold shadow-xl hover:scale-[1.03] transition-all"
                        >
                          Unlock Goal
                        </button>

                      ) : (

                        <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-5 py-3 rounded-2xl inline-flex font-semibold">

                          Active

                        </div>

                      )}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>





        {/* ANALYTICS TABLE */}

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-white/5">

              <tr>

                <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                  Goal
                </th>

                <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                  Weightage
                </th>

                <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                  Status
                </th>

                <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                  Progress
                </th>

              </tr>

            </thead>





            <tbody>

              {goals.length === 0 ? (

                <tr>

                  <td
                    colSpan="4"
                    className="text-center py-20 text-gray-500 text-lg"
                  >

                    No goals available

                  </td>

                </tr>

              ) : (

                goals.map((goal) => (

                  <tr
                    key={goal.id}
                    className="border-b border-white/5 hover:bg-white/[0.03] transition-all"
                  >

                    <td className="py-6 px-8">

                      <div className="flex items-center gap-4">

                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white font-black text-lg shadow-xl">
                          G
                        </div>

                        <div>

                          <p className="font-bold text-white text-lg">
                            {goal.title}
                          </p>

                          <p className="text-gray-400 text-sm mt-1">
                            {goal.thrustArea}
                          </p>

                        </div>

                      </div>

                    </td>





                    <td className="py-6 px-8">

                      <div className="flex items-center gap-4">

                        <div className="w-[120px] h-3 bg-white/10 rounded-full overflow-hidden">

                          <div
                            className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full"

                            style={{
                              width: `${goal.weightage}%`
                            }}
                          />

                        </div>

                        <span className="text-white font-bold">
                          {goal.weightage}%
                        </span>

                      </div>

                    </td>





                    <td className="py-6 px-8">

                      <span
                        className={`
                          px-5 py-3 rounded-2xl text-sm font-bold

                          ${goal.status === "Approved"
                            ? "bg-green-500/20 text-green-400 border border-green-500/20"
                            : goal.status === "Submitted"
                              ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/20"
                              : goal.status === "Returned"
                                ? "bg-red-500/20 text-red-400 border border-red-500/20"
                                : "bg-gray-500/20 text-gray-300 border border-gray-500/20"
                          }
                        `}
                      >
                        {goal.status}
                      </span>

                    </td>





                    <td className="py-6 px-8">

                      <div className="flex items-center gap-4">

                        <div className="w-[140px] h-3 bg-white/10 rounded-full overflow-hidden">

                          <div
                            className="h-full bg-gradient-to-r from-green-500 to-cyan-500 rounded-full"

                            style={{
                              width: `${goal.progress || 0}%`
                            }}
                          />

                        </div>

                        <span className="text-white font-bold">
                          {goal.progress || 0}%
                        </span>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>


        {/* ANALYTICS CHARTS */}

        <div className="mx-8 mt-10 mb-8 grid grid-cols-2 gap-8">




          {/* PIE CHART */}

          <div className="bg-[#111827] border border-white/10 rounded-[30px] p-8 shadow-2xl">

            <div className="mb-8">

              <h2 className="text-2xl font-black text-white">
                Goal Status Distribution
              </h2>

              <p className="text-gray-400 mt-2">
                Approved vs Pending goals
              </p>

            </div>





            <div className="h-[320px]">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <PieChart>

                  <Pie
                    data={statusData}

                    cx="50%"
                    cy="50%"

                    outerRadius={110}

                    dataKey="value"

                    label
                  >

                    {statusData.map((entry, index) => (

                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />

                    ))}

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            </div>

          </div>





          {/* BAR CHART */}

          <div className="bg-[#111827] border border-white/10 rounded-[30px] p-8 shadow-2xl">

            <div className="mb-8">

              <h2 className="text-2xl font-black text-white">
                Goal Progress Analytics
              </h2>

              <p className="text-gray-400 mt-2">
                Employee progress tracking overview
              </p>

            </div>





            <div className="h-[320px]">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <BarChart data={progressData}>

                  <XAxis dataKey="name" />

                  <YAxis />

                  <Tooltip />

                  <Bar
                    dataKey="progress"
                    fill="#06b6d4"
                    radius={[10, 10, 0, 0]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>
        {/* GLOBAL SEARCH + FILTER */}

        <div className="mx-8 mt-10 mb-8 flex items-center justify-between gap-6">




          {/* SEARCH */}

          <input
            type="text"

            placeholder="Search organization goals..."

            value={search}

            onChange={(e) =>
              setSearch(e.target.value)
            }

            className="flex-1 bg-[#111827] border border-white/10 text-white p-4 rounded-2xl outline-none focus:border-cyan-500"
          />





          {/* FILTER */}

          <select
            value={filterStatus}

            onChange={(e) =>
              setFilterStatus(
                e.target.value
              )
            }

            className="bg-[#111827] border border-white/10 text-white px-5 py-4 rounded-2xl outline-none"
          >

            <option value="All">
              All
            </option>

            <option value="Approved">
              Approved
            </option>

            <option value="Submitted">
              Submitted
            </option>

            <option value="Returned">
              Returned
            </option>

          </select>

        </div>

        {/* ESCALATION LOG PANEL */}

<div className="
  mx-8
  mt-10
  mb-8
  bg-[#111827]
  border border-white/10
  rounded-[30px]
  overflow-hidden
  shadow-2xl
">




  {/* HEADER */}

  <div className="
    p-8
    border-b border-white/10
    flex items-center justify-between
  ">

    <div>

      <h2 className="text-3xl font-black text-white">
        Escalation Governance Log
      </h2>

      <p className="text-gray-400 mt-2">
        Administrative escalation tracking history
      </p>

    </div>





    <div className="
      bg-red-500/10
      border border-red-500/20
      text-red-300
      px-5 py-3
      rounded-2xl
      font-semibold
    ">

      {escalationLogs.length} Escalations

    </div>

  </div>





  {/* LOGS */}

  <div className="p-6 space-y-5">

    {escalationLogs.length === 0 ? (

      <div className="
        bg-[#0b1220]
        border border-white/10
        rounded-2xl
        p-8
        text-center
      ">

        <p className="text-gray-400 text-lg">
          No escalations recorded
        </p>

      </div>

    ) : (

      escalationLogs.map((log) => (

        <div
          key={log.id}

          className="
            bg-[#0b1220]
            border border-white/10
            rounded-2xl
            p-5
            flex items-center justify-between
          "
        >

          <div>

            <p className="text-white font-medium">
              {log.message}
            </p>





            <p className="text-gray-500 text-sm mt-2">
              {log.createdAt}
            </p>

          </div>





          <span
            className={`
              px-4 py-2 rounded-xl text-sm font-bold

              ${log.severity === "error"
                ? "bg-red-500/20 text-red-400"
                : log.severity === "warning"
                ? "bg-yellow-500/20 text-yellow-400"
                : "bg-cyan-500/20 text-cyan-400"
              }
            `}
          >

            {log.severity}

          </span>

        </div>

      ))

    )}

  </div>

</div>
{/* MANAGER EFFECTIVENESS */}

<div className="
  mx-8
  mt-10
  mb-8
  bg-[#111827]
  border border-white/10
  rounded-[30px]
  overflow-hidden
  shadow-2xl
">




  {/* HEADER */}

  <div className="
    p-8
    border-b border-white/10
  ">

    <h2 className="text-3xl font-black text-white">
      Manager Effectiveness Analytics
    </h2>





    <p className="text-gray-400 mt-2">
      Governance approval and completion comparison
    </p>

  </div>





  {/* TABLE */}

  <div className="overflow-x-auto">

    <table className="w-full">

      <thead className="bg-white/5">

        <tr>

          <th className="
            text-left
            py-5 px-8
            text-gray-300
          ">

            Manager

          </th>





          <th className="
            text-left
            py-5 px-8
            text-gray-300
          ">

            Approvals

          </th>





          <th className="
            text-left
            py-5 px-8
            text-gray-300
          ">

            Completion %

          </th>

        </tr>

      </thead>





      <tbody>

        {managerAnalytics.map((manager) => (

          <tr
            key={manager.name}

            className="
              border-b border-white/5
              hover:bg-white/[0.03]
              transition-all
            "
          >

            <td className="
              py-6 px-8
              text-white
              font-semibold
            ">

              {manager.name}

            </td>





            <td className="
              py-6 px-8
              text-cyan-400
              font-bold
            ">

              {manager.approvals}

            </td>





            <td className="py-6 px-8">

              <div className="
                flex items-center gap-4
              ">

                <div className="
                  w-full
                  bg-white/10
                  rounded-full
                  h-3
                ">

                  <div
                    className="
                      h-3
                      rounded-full
                      bg-gradient-to-r
                      from-cyan-500
                      to-blue-500
                    "

                    style={{
                      width:
                        `${manager.completion}%`
                    }}
                  />

                </div>





                <span className="
                  text-white
                  font-bold
                ">

                  {manager.completion}%

                </span>

              </div>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  </div>

</div>
{/* ORGANIZATION HIERARCHY */}

<div className="
  mx-8
  mt-10
  mb-8
  bg-[#111827]
  border border-white/10
  rounded-[30px]
  overflow-hidden
  shadow-2xl
">




  {/* HEADER */}

  <div className="
    p-8
    border-b border-white/10
  ">

    <h2 className="text-3xl font-black text-white">
      Organization Hierarchy
    </h2>





    <p className="text-gray-400 mt-2">
      Department and reporting structure
    </p>

  </div>





  {/* HIERARCHY CARDS */}

  <div className="
    grid grid-cols-3
    gap-6
    p-8
  ">

    {orgHierarchy.map((dept) => (

      <div
        key={dept.department}

        className="
          bg-[#0b1220]
          border border-white/10
          rounded-3xl
          p-6
          hover:border-cyan-500/30
          hover:scale-[1.02]
          transition-all
        "
      >

        <h3 className="
          text-2xl
          font-black
          text-white
        ">

          {dept.department}

        </h3>





        <p className="
          text-cyan-400
          mt-4
          font-semibold
        ">

          Manager:
          {" "}
          {dept.manager}

        </p>





        <div className="
          mt-6
          bg-white/5
          rounded-2xl
          p-4
        ">

          <p className="
            text-gray-400
            text-sm
          ">

            Employees

          </p>





          <h2 className="
            text-4xl
            font-black
            text-white
            mt-2
          ">

            {dept.employees}

          </h2>

        </div>

      </div>

    ))}

  </div>

</div>
        {/* SYSTEM NOTIFICATIONS */}

        {systemAlerts.length > 0 && (

          <div className="mx-8 mt-10 mb-8 bg-[#111827] border border-white/10 rounded-[30px] overflow-hidden shadow-2xl">




            {/* HEADER */}

            <div className="p-8 border-b border-white/10 flex items-center justify-between">

              <div>

                <h2 className="text-3xl font-black text-white">
                  System Notifications
                </h2>

                <p className="text-gray-400 mt-2">
                  Governance alerts and operational warnings
                </p>

              </div>





              <div className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 px-5 py-3 rounded-2xl font-semibold">

                {systemAlerts.length} Alerts

              </div>

            </div>





            {/* ALERTS */}

            <div className="p-6 space-y-5">

              {systemAlerts.map((alert) => (

                <div
                  key={alert.id}

                  className={`
            p-5 rounded-2xl border flex items-center justify-between

            ${alert.type === "warning"
                      ? "bg-yellow-500/10 border-yellow-500/20"
                      : alert.type === "error"
                        ? "bg-red-500/10 border-red-500/20"
                        : "bg-cyan-500/10 border-cyan-500/20"
                    }
          `}
                >

                  <p
                    className={`
              font-medium

              ${alert.type === "warning"
                        ? "text-yellow-400"
                        : alert.type === "error"
                          ? "text-red-400"
                          : "text-cyan-400"
                      }
            `}
                  >

                    {alert.message}

                  </p>





                  <div
                    className={`
              w-3 h-3 rounded-full

              ${alert.type === "warning"
                        ? "bg-yellow-400"
                        : alert.type === "error"
                          ? "bg-red-400"
                          : "bg-cyan-400"
                      }
            `}
                  />

                </div>

              ))}

            </div>

          </div>

        )}
        {/* REAL-TIME ACTIVITY FEED */}

        <div className="mx-8 mt-10 mb-8 bg-[#111827] border border-white/10 rounded-[30px] overflow-hidden shadow-2xl">




          {/* HEADER */}

          <div className="p-8 border-b border-white/10 flex items-center justify-between">

            <div>

              <h2 className="text-3xl font-black text-white">
                Organization Activity Feed
              </h2>

              <p className="text-gray-400 mt-2">
                Real-time governance and workflow updates
              </p>

            </div>





            <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-5 py-3 rounded-2xl font-semibold">

              {activities.length} Activities

            </div>

          </div>





          {/* FEED */}

          <div className="p-6 space-y-5">

            {activities.length === 0 ? (

              <div className="bg-[#0b1220] border border-white/10 rounded-2xl p-8 text-center">

                <p className="text-gray-400 text-lg">
                  No recent activities
                </p>

              </div>

            ) : (

              activities.map((activity) => (

                <div
                  key={activity.id}

                  className={`
            p-5 rounded-2xl border flex items-center justify-between

            ${activity.type === "success"
                      ? "bg-green-500/10 border-green-500/20"
                      : activity.type === "error"
                        ? "bg-red-500/10 border-red-500/20"
                        : "bg-cyan-500/10 border-cyan-500/20"
                    }
          `}
                >

                  <p
                    className={`
              font-medium

              ${activity.type === "success"
                        ? "text-green-400"
                        : activity.type === "error"
                          ? "text-red-400"
                          : "text-cyan-400"
                      }
            `}
                  >

                    {activity.message}

                  </p>





                  <div
                    className={`
              w-3 h-3 rounded-full

              ${activity.type === "success"
                        ? "bg-green-400"
                        : activity.type === "error"
                          ? "bg-red-400"
                          : "bg-cyan-400"
                      }
            `}
                  />

                </div>

              ))

            )}

          </div>

        </div>
        {/* USER MANAGEMENT */}

        <div className="mx-8 mt-10 mb-8 bg-[#111827] border border-white/10 rounded-[30px] overflow-hidden shadow-2xl">




          {/* HEADER */}

          <div className="p-8 border-b border-white/10 flex items-center justify-between">

            <div>

              <h2 className="text-3xl font-black text-white">
                User Management
              </h2>

              <p className="text-gray-400 mt-2">
                Manage organization access and roles
              </p>

            </div>





            <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-5 py-3 rounded-2xl font-semibold">

              {users.length} Users

            </div>

          </div>





          {/* TABLE */}

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-white/5">

                <tr>

                  <th className="text-left py-6 px-8 text-gray-300">
                    User
                  </th>

                  <th className="text-left py-6 px-8 text-gray-300">
                    Role
                  </th>

                  <th className="text-left py-6 px-8 text-gray-300">
                    Status
                  </th>

                  <th className="text-left py-6 px-8 text-gray-300">
                    Action
                  </th>

                </tr>

              </thead>





              <tbody>

                {users.map((user) => (

                  <tr
                    key={user.id}
                    className="border-b border-white/5 hover:bg-white/[0.03]"
                  >

                    {/* USER */}

                    <td className="py-6 px-8">

                      <div className="flex items-center gap-4">

                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white font-black text-lg">

                          {user.name.charAt(0)}

                        </div>





                        <div>

                          <p className="text-white font-bold">
                            {user.name}
                          </p>

                        </div>

                      </div>

                    </td>





                    {/* ROLE */}

                    <td className="py-6 px-8">

                      <select
                        value={user.role}

                        onChange={(e) =>
                          updateUserRole(
                            user.id,
                            e.target.value
                          )
                        }

                        className="bg-[#0b1220] border border-white/10 text-cyan-300 px-4 py-3 rounded-xl outline-none font-semibold"
                      >

                        <option value="Employee">
                          Employee
                        </option>

                        <option value="Manager">
                          Manager
                        </option>

                        <option value="Admin">
                          Admin
                        </option>

                      </select>

                    </td>





                    {/* STATUS */}

                    <td className="py-6 px-8">

                      <span
                        className={`
                  px-4 py-2 rounded-xl font-semibold

                  ${user.active
                            ? "bg-green-500/10 text-green-400 border border-green-500/20"
                            : "bg-red-500/10 text-red-400 border border-red-500/20"
                          }
                `}
                      >

                        {user.active
                          ? "Active"
                          : "Inactive"
                        }

                      </span>

                    </td>





                    {/* ACTION */}

                    <td className="py-6 px-8">

                      <button
                        onClick={() =>
                          toggleUserStatus(user.id)
                        }

                        className={`
                  px-5 py-3 rounded-2xl text-white font-semibold transition-all

                  ${user.active
                            ? "bg-red-600 hover:bg-red-700"
                            : "bg-green-600 hover:bg-green-700"
                          }
                `}
                      >

                        {user.active
                          ? "Deactivate"
                          : "Activate"
                        }

                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* EMPLOYEE COMPLETION TRACKER */}

        <div className="mx-8 mb-8 mt-10 bg-[#111827] border border-white/10 rounded-3xl overflow-hidden">

          <div className="p-6 border-b border-white/10">

            <h2 className="text-2xl font-black text-white">
              Employee Completion Tracker
            </h2>

            <p className="text-gray-400 mt-2">
              Monitor employee submission and check-in completion
            </p>

          </div>





          <table className="w-full">

            <thead className="bg-white/5">

              <tr>

                <th className="text-left py-5 px-6 text-gray-300">
                  Goal
                </th>

                <th className="text-left py-5 px-6 text-gray-300">
                  Submission
                </th>

                <th className="text-left py-5 px-6 text-gray-300">
                  Check-in
                </th>

                <th className="text-left py-5 px-6 text-gray-300">
                  Overall Status
                </th>

              </tr>

            </thead>





            <tbody>

              {filteredGoals.map((goal) => (

                <tr
                  key={goal.id}
                  className="border-b border-white/5 hover:bg-white/[0.03] transition-all"
                >

                  <td className="py-5 px-6">

                    <div>

                      <p className="text-white font-semibold">
                        {goal.title}
                      </p>

                      <p className="text-gray-400 text-sm mt-1">
                        {goal.thrustArea}
                      </p>

                    </div>

                  </td>





                  <td className="py-5 px-6">

                    <span
                      className={`
                        px-4 py-2 rounded-xl text-sm font-semibold

                        ${goal.submitted
                          ? "bg-green-500/20 text-green-400"
                          : "bg-red-500/20 text-red-400"
                        }
                      `}
                    >

                      {goal.submitted
                        ? "Submitted"
                        : "Pending"
                      }

                    </span>

                  </td>





                  <td className="py-5 px-6">

                    <span
                      className={`
                        px-4 py-2 rounded-xl text-sm font-semibold

                        ${goal.checkInStatus === "Completed"
                          ? "bg-green-500/20 text-green-400"
                          : goal.checkInStatus === "On Track"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-gray-500/20 text-gray-300"
                        }
                      `}
                    >

                      {goal.checkInStatus || "Not Started"}

                    </span>

                  </td>





                  <td className="py-5 px-6">

                    <span
                      className={`
                        px-4 py-2 rounded-xl text-sm font-bold

                        ${goal.status === "Approved"
                          ? "bg-cyan-500/20 text-cyan-400"
                          : goal.status === "Returned"
                            ? "bg-red-500/20 text-red-400"
                            : "bg-yellow-500/20 text-yellow-400"
                        }
                      `}
                    >

                      {goal.status}

                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default AdminDashboard;