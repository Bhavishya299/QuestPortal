import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  sendWorkflowEmail
} from "../../services/emailService";
import DashboardLayout from "../../layouts/DashboardLayout";

import { addAuditLog } from "../../services/auditService";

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

import {
getGoals,
subscribeGoals,
updateGoal,
addGoal
} from "../../services/goalService";

function ManagerDashboard() {

  const [goals, setGoals] = useState([]);

  const [sharedTitle, setSharedTitle] =
  useState("");

const [sharedTarget, setSharedTarget] =
  useState("");

const [sharedEmployees, setSharedEmployees] =
  useState("");

  const [search, setSearch] =
    useState("");

  const [filterStatus, setFilterStatus] =
    useState("All");


  const [notifications, setNotifications] =
    useState([]);


  // FETCH GOALS

  const fetchGoals = async () => {

    try {

      const data = await getGoals();





      const safeGoals = data.map(goal => ({

        ...goal,

        managerComment:
          goal.managerComment ?? "",

        checkInStatus:
          goal.checkInStatus ??
          "Not Started",

        progress:
          goal.progress ?? 0,

        target:
          goal.target ?? 0,

        weightage:
          goal.weightage ?? 0

      }));





      setGoals(safeGoals);

    }

    catch (error) {

      console.log(error);

      toast.error(
        "Failed to fetch goals"
      );

    }
  };




useEffect(() => {

  const unsubscribe =

    subscribeGoals((data) => {

      const safeGoals =
        data.map(goal => ({

          ...goal,

          managerComment:
            goal.managerComment ?? "",

          checkInStatus:
            goal.checkInStatus ??
            "Not Started",

          progress:
            goal.progress ?? 0,

          target:
            goal.target ?? 0,

          weightage:
            goal.weightage ?? 0

        }));





      setGoals(safeGoals);

    });





  return () => unsubscribe();

}, []);





  useEffect(() => {

    const generatedNotifications = [];





    goals.forEach((goal) => {




      // SUBMITTED

      if (goal.status === "Submitted") {

        generatedNotifications.push({

          id:
            goal.id + "-submitted",

          message:
            `"${goal.title}" is awaiting approval.`,

          type: "warning"

        });

      }






      // RETURNED

      if (goal.status === "Returned") {

        generatedNotifications.push({

          id:
            goal.id + "-returned",

          message:
            `"${goal.title}" was returned for revision.`,

          type: "error"

        });

      }






      // COMPLETED

      if (
        goal.checkInStatus ===
        "Completed"
      ) {

        generatedNotifications.push({

          id:
            goal.id + "-completed",

          message:
            `"${goal.title}" check-in completed.`,

          type: "success"

        });

      }

    });





    setNotifications(
      generatedNotifications
    );

  }, [goals]);





  // FILTERED GOALS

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





  // CHART DATA

  const statusData = [

    {
      name: "Approved",

      value:
        goals.filter(
          goal =>
            goal.status === "Approved"
        ).length
    },

    {
      name: "Pending",

      value:
        goals.filter(
          goal =>
            goal.status !== "Approved"
        ).length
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

  const approvedCount =

    goals.filter(
      goal =>
        goal.status === "Approved"
    ).length;





  const returnedCount =

    goals.filter(
      goal =>
        goal.status === "Returned"
    ).length;





  const completedCount =

    goals.filter(
      goal =>
        goal.checkInStatus ===
        "Completed"
    ).length;





  const teamPerformance =

    goals.length > 0

      ? Math.round(
        (
          (
            approvedCount +
            completedCount
          ) / (goals.length * 2)
        ) * 100
      )

      : 0;

  const pendingApprovalGoals =

    goals.filter(

      goal =>
        goal.status === "Submitted"

    );
    const handleCreateSharedGoal =
  async () => {

    try {

      const employeeList =

        sharedEmployees
          .split(",")
          .map(emp => emp.trim())
          .filter(Boolean);





      for (const employee of employeeList) {

        await addGoal({

          title: sharedTitle,

          description:
            "Shared organizational KPI",

          thrustArea:
            "Organization KPI",

          uomType: "percentage",

          target: sharedTarget,

          weightage:
            Math.floor(
              100 / employeeList.length
            ),

          employeeName: employee,





          // GOVERNANCE

          shared: true,

          primaryOwner: "Manager",

          sharedGoalId:
            Date.now().toString(),

          readOnlyFields: true,





          // WORKFLOW

          approved: true,

          submitted: true,

          locked: true,

          status: "Approved",

          progress: 0,

          checkInStatus:
            "Not Started",

          managerComment: ""

        });
      }





      toast.success(
        "Shared KPI assigned"
      );





      setSharedTitle("");

      setSharedTarget("");

      setSharedEmployees("");





      fetchGoals();

    }

    catch (error) {

      console.log(error);

      toast.error(
        "Failed to create shared goal"
      );

    }
  };

  // APPROVE GOAL

  const handleApprove = async (id) => {

    try {

      await updateGoal(id, {

        approved: true,

        locked: true,

        submitted: true,

        status: "Approved",

        actualAchievement: "",

        progress: 0,

        checkInStatus: "Not Started",

        managerComment: ""

      });





      await addAuditLog({

        action: "Goal Approved",

        goalId: id,

        user: "Manager",

        timestamp:
          new Date().toISOString()

      });





      await fetchGoals();
await sendWorkflowEmail(

  "Employee",

  goal.title,

  "Your goal was approved by the manager."

);
      toast.success(
        "Goal Approved"
      );

    }

    catch (error) {

      console.log(error);

      toast.error(
        "Approve failed"
      );

    }
  };





  // RETURN GOAL

  const handleReject = async (id) => {

    try {

      await updateGoal(id, {

        approved: false,

        locked: false,

        submitted: false,

        status: "Returned"

      });





      await addAuditLog({

        action: "Goal Returned",

        goalId: id,

        user: "Manager",

        timestamp:
          new Date().toISOString()

      });





      await fetchGoals();

      toast.success(
        "Goal Returned"
      );

    }

    catch (error) {

      console.log(error);
await sendWorkflowEmail(

  "Employee",

  goal.title,

  "Your goal was returned for revision."

);
      toast.error(
        "Return failed"
      );

    }
  };





  // SAVE COMMENT / EDITS

  const handleCommentSave = async (goal) => {

    try {

      await updateGoal(goal.id, {

        managerComment:
          goal.managerComment ?? "",

        target:
          Number(goal.target),

        weightage:
          Number(goal.weightage)

      });





      await fetchGoals();

      toast.success(
        "Changes Saved"
      );

    }

    catch (error) {

      console.log(error);

      toast.error(
        "Save failed"
      );

    }
  };





  return (

    <DashboardLayout title="Manager Dashboard">



      {/* NOTIFICATION CENTER */}

      {notifications.length > 0 && (

        <div className="mb-8 bg-[#111827] border border-white/10 rounded-[30px] p-6 shadow-2xl">

          <div className="flex items-center justify-between mb-6">

            <div>

              <h2 className="text-2xl font-black text-white">
                Workflow Notifications
              </h2>

              <p className="text-gray-400 mt-1">
                Team governance activity feed
              </p>

            </div>





            <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-4 py-2 rounded-2xl font-semibold">

              {notifications.length} Updates

            </div>

          </div>





          <div className="space-y-4">

            {notifications.map((notification) => (

              <div
                key={notification.id}

                className={`
            p-5 rounded-2xl border flex items-center justify-between

            ${notification.type === "success"
                    ? "bg-green-500/10 border-green-500/20"
                    : notification.type === "error"
                      ? "bg-red-500/10 border-red-500/20"
                      : "bg-yellow-500/10 border-yellow-500/20"
                  }
          `}
              >

                <p
                  className={`
              font-medium

              ${notification.type === "success"
                      ? "text-green-400"
                      : notification.type === "error"
                        ? "text-red-400"
                        : "text-yellow-400"
                    }
            `}
                >

                  {notification.message}

                </p>





                <div
                  className={`
              w-3 h-3 rounded-full

              ${notification.type === "success"
                      ? "bg-green-400"
                      : notification.type === "error"
                        ? "bg-red-400"
                        : "bg-yellow-400"
                    }
            `}
                />

              </div>

            ))}

          </div>

        </div>

      )}
      {/* SHARED KPI CREATOR */}

<div className="bg-[#111827] border border-white/10 rounded-[30px] p-8 shadow-2xl mb-8">




  <div className="flex items-center justify-between mb-8">

    <div>

      <h2 className="text-3xl font-black text-white">
        Shared KPI Assignment
      </h2>

      <p className="text-gray-400 mt-2">
        Create organizational goals for multiple employees
      </p>

    </div>





    <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-5 py-3 rounded-2xl font-semibold">

      Enterprise KPI

    </div>

  </div>





  <div className="grid grid-cols-3 gap-6">




    {/* TITLE */}

    <input
      type="text"

      placeholder="Shared KPI Title"

      value={sharedTitle}

      onChange={(e) =>
        setSharedTitle(e.target.value)
      }

      className="
        bg-[#0b1220]
        border border-white/10
        text-white
        p-4 rounded-2xl
        outline-none
        focus:border-cyan-500
      "
    />





    {/* TARGET */}

    <input
      type="number"

      placeholder="Target"

      value={sharedTarget}

      onChange={(e) =>
        setSharedTarget(e.target.value)
      }

      className="
        bg-[#0b1220]
        border border-white/10
        text-white
        p-4 rounded-2xl
        outline-none
        focus:border-cyan-500
      "
    />





    {/* EMPLOYEES */}

    <input
      type="text"

      placeholder="Employees (comma separated)"

      value={sharedEmployees}

      onChange={(e) =>
        setSharedEmployees(e.target.value)
      }

      className="
        bg-[#0b1220]
        border border-white/10
        text-white
        p-4 rounded-2xl
        outline-none
        focus:border-cyan-500
      "
    />

  </div>





  <button
    onClick={handleCreateSharedGoal}

    className="
      mt-6
      bg-gradient-to-r
      from-blue-600
      to-cyan-500
      hover:scale-105
      transition-all
      text-white
      px-8 py-4
      rounded-2xl
      font-bold
    "
  >
    Create Shared Goal
  </button>

</div>
      {/* TOP CARDS */}

      <div className="grid grid-cols-4 gap-6 mb-8">




        {/* TEAM GOALS */}

        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-6 shadow-2xl">

          <p className="text-white/70 text-sm">
            Team Goals
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            {goals.length}
          </h2>

        </div>





        {/* APPROVED */}

        <div className="bg-[#111827] border border-white/10 rounded-3xl p-6 shadow-2xl">

          <p className="text-gray-400 text-sm">
            Approved
          </p>

          <h2 className="text-5xl font-black text-green-400 mt-4">

            {
              goals.filter(
                goal =>
                  goal.status ===
                  "Approved"
              ).length
            }

          </h2>

        </div>





        {/* PENDING */}

        <div className="bg-[#111827] border border-white/10 rounded-3xl p-6 shadow-2xl">

          <p className="text-gray-400 text-sm">
            Pending
          </p>

          <h2 className="text-5xl font-black text-yellow-400 mt-4">

            {
              goals.filter(
                goal =>
                  goal.status !==
                  "Approved"
              ).length
            }

          </h2>

        </div>





        {/* COMPLETED */}

        <div className="bg-[#111827] border border-white/10 rounded-3xl p-6 shadow-2xl">

          <p className="text-gray-400 text-sm">
            Completed
          </p>

          <h2 className="text-5xl font-black text-cyan-400 mt-4">

            {
              goals.filter(
                goal =>
                  goal.checkInStatus ===
                  "Completed"
              ).length
            }

          </h2>

        </div>

      </div>





      {/* SEARCH + FILTER */}

      <div className="flex items-center justify-between gap-6 mb-6">




        {/* SEARCH */}

        <input
          type="text"

          placeholder="Search team goals..."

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


      {/* KPI INSIGHTS */}

      <div className="grid grid-cols-4 gap-6 mb-8">




        {/* PERFORMANCE */}

        <div className="bg-[#111827] border border-white/10 rounded-[30px] p-6 shadow-2xl">

          <p className="text-gray-400 text-sm">
            Team Performance
          </p>

          <h2 className="text-5xl font-black text-cyan-400 mt-4">
            {teamPerformance}%
          </h2>

          <p className="text-gray-500 mt-2">
            Overall governance score
          </p>

        </div>





        {/* APPROVED */}

        <div className="bg-[#111827] border border-white/10 rounded-[30px] p-6 shadow-2xl">

          <p className="text-gray-400 text-sm">
            Approved Goals
          </p>

          <h2 className="text-5xl font-black text-green-400 mt-4">
            {approvedCount}
          </h2>

          <p className="text-gray-500 mt-2">
            Successfully approved
          </p>

        </div>





        {/* RETURNED */}

        <div className="bg-[#111827] border border-white/10 rounded-[30px] p-6 shadow-2xl">

          <p className="text-gray-400 text-sm">
            Returned Goals
          </p>

          <h2 className="text-5xl font-black text-red-400 mt-4">
            {returnedCount}
          </h2>

          <p className="text-gray-500 mt-2">
            Sent back for revision
          </p>

        </div>





        {/* COMPLETED */}

        <div className="bg-[#111827] border border-white/10 rounded-[30px] p-6 shadow-2xl">

          <p className="text-gray-400 text-sm">
            Completed Check-ins
          </p>

          <h2 className="text-5xl font-black text-yellow-400 mt-4">
            {completedCount}
          </h2>

          <p className="text-gray-500 mt-2">
            Quarterly updates completed
          </p>

        </div>

      </div>

      {/* APPROVAL QUEUE */}

      <div className="bg-[#111827] border border-white/10 rounded-[30px] overflow-hidden shadow-2xl mb-8">




        {/* HEADER */}

        <div className="p-8 border-b border-white/10 flex items-center justify-between">

          <div>

            <h2 className="text-3xl font-black text-white">
              Pending Approval Queue
            </h2>

            <p className="text-gray-400 mt-2">
              Goals awaiting governance review
            </p>

          </div>





          <div className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 px-5 py-3 rounded-2xl font-semibold">

            {pendingApprovalGoals.length} Pending

          </div>

        </div>





        {/* QUEUE */}

        <div className="p-6 space-y-5">

          {pendingApprovalGoals.length === 0 ? (

            <div className="bg-[#0b1220] border border-white/10 rounded-2xl p-8 text-center">

              <p className="text-gray-400 text-lg">
                No pending approvals
              </p>

            </div>

          ) : (

            pendingApprovalGoals.map((goal) => (

              <div
                key={goal.id}

                className="bg-[#0b1220] border border-white/10 rounded-2xl p-6 flex items-center justify-between"
              >

                {/* LEFT */}

                <div>

                  <h3 className="text-white text-xl font-bold">
                    {goal.title}
                  </h3>

                  <p className="text-gray-400 mt-2">
                    {goal.thrustArea}
                  </p>

                </div>





                {/* ACTIONS */}

                <div className="flex gap-4">

                  <button
                    onClick={() =>
                      handleApprove(goal.id)
                    }

                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all"
                  >
                    Approve
                  </button>





                  <button
                    onClick={() =>
                      handleReject(goal.id)
                    }

                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all"
                  >
                    Return
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </div>
      {/* TEAM ANALYTICS */}

      <div className="grid grid-cols-2 gap-8 mb-8">




        {/* PIE */}

        <div className="bg-[#111827] border border-white/10 rounded-[30px] p-8 shadow-2xl">

          <div className="mb-8">

            <h2 className="text-2xl font-black text-white">
              Team Goal Distribution
            </h2>

            <p className="text-gray-400 mt-2">
              Approved vs pending goals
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
                      fill={
                        COLORS[
                        index %
                        COLORS.length
                        ]
                      }
                    />

                  ))}

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>





        {/* BAR */}

        <div className="bg-[#111827] border border-white/10 rounded-[30px] p-8 shadow-2xl">

          <div className="mb-8">

            <h2 className="text-2xl font-black text-white">
              Team Progress Analytics
            </h2>

            <p className="text-gray-400 mt-2">
              Team KPI progress overview
            </p>

          </div>





          <div className="h-[320px]">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <BarChart
                data={progressData}
              >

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





      {/* MAIN TABLE */}

      <div className="bg-[#111827] border border-white/10 rounded-[30px] overflow-hidden shadow-2xl">




        {/* HEADER */}

        <div className="p-8 border-b border-white/10">

          <h2 className="text-3xl font-black text-white">
            Team Goals & Check-ins
          </h2>

          <p className="text-gray-400 mt-2">
            Review employee goals and progress
          </p>

        </div>





        {/* TABLE */}

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-white/5">

              <tr>

                <th className="text-left py-5 px-8 text-gray-300">
                  Goal
                </th>

                <th className="text-left py-5 px-8 text-gray-300">
                  Target
                </th>

                <th className="text-left py-5 px-8 text-gray-300">
                  Weightage
                </th>

                <th className="text-left py-5 px-8 text-gray-300">
                  Progress
                </th>

                <th className="text-left py-5 px-8 text-gray-300">
                  Status
                </th>

                <th className="text-left py-5 px-8 text-gray-300">
                  Comment
                </th>

                <th className="text-left py-5 px-8 text-gray-300">
                  Actions
                </th>

              </tr>

            </thead>





            <tbody>

              {filteredGoals.map((goal, index) => (

                <tr
                  key={goal.id}
                  className="border-b border-white/5 hover:bg-white/[0.03]"
                >

                  {/* GOAL */}

                  <td className="py-6 px-8">

                    <div>

                      <p className="text-white font-bold">
                        {goal.title}
                      </p>

                      <p className="text-gray-400 text-sm mt-1">
                        {goal.thrustArea}
                      </p>

                    </div>

                  </td>





                  {/* TARGET */}

                  <td className="py-6 px-8">

                    <input
                      type="number"

                      value={goal.target}

                      disabled={
                        goal.status ===
                        "Approved"
                      }

                      onChange={(e) => {

                        const updatedGoals =
                          [...goals];

                        const goalIndex =
                          goals.findIndex(
                            g =>
                              g.id ===
                              goal.id
                          );

                        updatedGoals[
                          goalIndex
                        ] = {

                          ...updatedGoals[
                          goalIndex
                          ],

                          target:
                            e.target.value

                        };

                        setGoals(
                          updatedGoals
                        );
                      }}

                      className="w-28 bg-[#0b1220] border border-white/10 text-white p-3 rounded-xl outline-none disabled:bg-gray-700"
                    />

                  </td>





                  {/* WEIGHTAGE */}

                  <td className="py-6 px-8">

                    <input
                      type="number"

                      value={goal.weightage}

                      disabled={
                        goal.status ===
                        "Approved"
                      }

                      onChange={(e) => {

                        const updatedGoals =
                          [...goals];

                        const goalIndex =
                          goals.findIndex(
                            g =>
                              g.id ===
                              goal.id
                          );

                        updatedGoals[
                          goalIndex
                        ] = {

                          ...updatedGoals[
                          goalIndex
                          ],

                          weightage:
                            e.target.value

                        };

                        setGoals(
                          updatedGoals
                        );
                      }}

                      className="w-24 bg-[#0b1220] border border-white/10 text-white p-3 rounded-xl outline-none disabled:bg-gray-700"
                    />

                  </td>





                  {/* PROGRESS */}

                  <td className="py-6 px-8">

                    <div className="flex items-center gap-3">

                      <div className="w-[120px] h-3 bg-white/10 rounded-full overflow-hidden">

                        <div
                          className="h-full bg-gradient-to-r from-blue-600 to-cyan-500"

                          style={{
                            width:
                              `${goal.progress}%`
                          }}
                        />

                      </div>





                      <span className="text-white font-semibold">

                        {goal.progress}%

                      </span>

                    </div>

                  </td>





                  {/* STATUS */}

                  <td className="py-6 px-8">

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

                      {goal.checkInStatus}

                    </span>

                  </td>





                  {/* COMMENT */}

                  <td className="py-6 px-8">

                    <input
                      type="text"

                      placeholder="Manager Comment"

                      value={
                        goal.managerComment
                      }

                      onChange={(e) => {

                        const updatedGoals =
                          [...goals];

                        const goalIndex =
                          goals.findIndex(
                            g =>
                              g.id ===
                              goal.id
                          );

                        updatedGoals[
                          goalIndex
                        ] = {

                          ...updatedGoals[
                          goalIndex
                          ],

                          managerComment:
                            e.target.value

                        };

                        setGoals(
                          updatedGoals
                        );
                      }}

                      className="w-full bg-[#0b1220] border border-white/10 text-white p-3 rounded-xl outline-none"
                    />

                  </td>





                  {/* ACTIONS */}

                  <td className="py-6 px-8">

                    <div className="flex gap-3 flex-wrap">

                      {/* APPROVE */}

                      <button
                        type="button"

                        onClick={() => {

                          if (
                            goal.status !==
                            "Approved"
                          ) {

                            handleApprove(
                              goal.id
                            );

                          }
                        }}

                        className={`
                          px-5 py-3 rounded-xl font-semibold transition-all text-white

                          ${goal.status === "Approved"
                            ? "bg-gray-600 cursor-not-allowed"
                            : "bg-green-600 hover:bg-green-700"
                          }
                        `}
                      >

                        Approve

                      </button>





                      {/* RETURN */}

                      <button
                        type="button"

                        onClick={() =>
                          handleReject(goal.id)
                        }

                        className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-xl font-semibold transition-all"
                      >

                        Return

                      </button>





                      {/* SAVE */}

                      <button
                        type="button"

                        onClick={() =>
                          handleCommentSave(goal)
                        }

                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition-all"
                      >

                        Save

                      </button>

                    </div>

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

export default ManagerDashboard;