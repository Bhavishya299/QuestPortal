import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  sendWorkflowEmail
} from "../../services/emailService";
import DashboardLayout from "../../layouts/DashboardLayout";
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
  addGoal,
  updateGoal,
  getGoals,
  subscribeGoals,
  deleteGoal
} from "../../services/goalService";

function EmployeeDashboard() {

  const [goals, setGoals] = useState([]);
  const currentMonth =
    new Date().getMonth() + 1;





  const isGoalWindow =
    currentMonth === 5;
  const [search, setSearch] = useState("");

  const [filterStatus, setFilterStatus] =
    useState("All");
  const [notifications, setNotifications] =
    useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [thrustArea, setThrustArea] = useState("");
  const [uomType, setUomType] = useState("");
  const [target, setTarget] = useState("");
  const [weightage, setWeightage] = useState("");



  // FETCH GOALS

  const fetchGoals = async () => {

    const data = await getGoals();

    setGoals(data);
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





  const completedCount =

    goals.filter(
      goal =>
        goal.checkInStatus === "Completed"
    ).length;





  const productivityScore =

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
  useEffect(() => {

    const unsubscribe =

      subscribeGoals((data) => {

        setGoals(data);

      });





    return () => unsubscribe();

  }, []);





  useEffect(() => {

    const generatedNotifications = [];





    goals.forEach((goal) => {

      if (goal.status === "Approved") {

        generatedNotifications.push({

          id: goal.id + "-approved",

          message:
            `"${goal.title}" has been approved.`,

          type: "success"

        });

      }






      if (goal.status === "Returned") {

        generatedNotifications.push({

          id: goal.id + "-returned",

          message:
            `"${goal.title}" was returned by manager.`,

          type: "error"

        });

      }






      if (
        goal.locked === false &&
        goal.status === "Returned"
      ) {

        generatedNotifications.push({

          id: goal.id + "-unlocked",

          message:
            `"${goal.title}" is editable again.`,

          type: "info"

        });

      }

    });





    setNotifications(
      generatedNotifications
    );

  }, [goals]);



  // CREATE GOAL

  const handleAddGoal = async (e) => {

    e.preventDefault();



    // VALIDATION 1 → MAX 8 GOALS

    if (goals.length >= 8) {
      alert("Maximum 8 goals allowed");
      return;
    }



    // VALIDATION 2 → MIN WEIGHTAGE

    if (Number(weightage) < 10) {
      alert("Minimum weightage is 10%");
      return;
    }



    // VALIDATION 3 → TOTAL 100

    const totalWeightage =
      goals.reduce((sum, goal) => sum + Number(goal.weightage), 0)
      + Number(weightage);

    if (totalWeightage > 100) {
      alert("Total weightage cannot exceed 100%");
      return;
    }



    // SAVE GOAL

    await addGoal({

      title,
      description,
      thrustArea,
      uomType,
      target,
      weightage,

      status: "Draft",

      submitted: false,
      approved: false,
      locked: false,

      createdAt:
        new Date().toISOString(),

      updatedAt:
        new Date().toISOString(),
      shared: false,

      primaryOwner: "Employee",

      sharedGoalId: "",

      readOnlyFields: false,

      managerComment: "",

    });



    // RESET FORM

    setTitle("");
    setDescription("");
    setThrustArea("");
    setUomType("");
    setTarget("");
    setWeightage("");



    fetchGoals();
  };



  // DELETE GOAL

  const handleDelete = async (id) => {

    await deleteGoal(id);

    fetchGoals();
  };

  const handleSubmitGoals = async () => {

    const totalWeightage = goals.reduce(

      (sum, goal) =>
        sum + Number(goal.weightage),

      0
    );




    // EXACT 100 VALIDATION

    if (totalWeightage !== 100) {

      toast.error(
        "Total goal weightage must be exactly 100%"
      );

      return;
    }




    // EMPTY GOALS VALIDATION

    if (goals.length === 0) {

      toast.error(
        "Create at least one goal"
      );

      return;
    }




    // SUBMIT GOALS

    for (let goal of goals) {

  await updateGoal(goal.id, {
    submitted: true,
    status: "Submitted",
    updatedAt: new Date().toISOString(),
  });

  await sendWorkflowEmail(
    "Manager",
    goal.title,
    "A goal was submitted for approval."
  );

}

    fetchGoals();

    toast.success(
      "Goals submitted successfully"
    );
  };

  return (

    <DashboardLayout title="Employee Dashboard">

      <div className="animate-[fadeIn_.6s_ease]">
        {/* NOTIFICATION CENTER */}

        {notifications.length > 0 && (

          <div className="mb-8 bg-[#111827] border border-white/10 rounded-[30px] p-6 shadow-2xl">

            <div className="flex items-center justify-between mb-6">

              <div>

                <h2 className="text-2xl font-black text-white">
                  Notification Center
                </h2>

                <p className="text-gray-400 mt-1">
                  Recent workflow updates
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
                        : "bg-cyan-500/10 border-cyan-500/20"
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
                          : "text-cyan-400"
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
                          : "bg-cyan-400"
                      }
            `}
                  />

                </div>

              ))}

            </div>

          </div>

        )}
        {/* TOP STATS */}

        <div className="grid grid-cols-1 md: gap-6 mb-8">

          <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-6 rounded-2xl shadow-lg text-white">

            <p className="text-sm opacity-80">
              Total Goals
            </p>

            <h2 className="text-4xl font-bold mt-3">
              {goals.length}
            </h2>

          </div>



          <div className="bg-gradient-to-r from-green-600 to-green-500 p-6 rounded-2xl shadow-lg text-white">

            <p className="text-sm opacity-80">
              Approved Goals
            </p>

            <h2 className="text-4xl font-bold mt-3">

              {
                goals.filter(goal => goal.approved === true).length
              }
            </h2>

          </div>



          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-6 rounded-2xl shadow-lg text-white">

            <p className="text-sm opacity-80">
              Pending Goals
            </p>

            <h2 className="text-4xl font-bold mt-3">
              {
                goals.filter(goal => goal.approved !== true).length
              }
            </h2>

          </div>

        </div>



        {/* FORM */}

        <div className="
  bg-[#111827]
  border border-white/10
  backdrop-blur-xl
  p-8
  rounded-[30px]
  shadow-2xl
  mb-8
  hover:border-cyan-500/20
  hover:shadow-cyan-500/10
  transition-all duration-300
">
          <div className="flex items-center justify-between mb-8">

            <div>

              <h2 className="text-3xl font-black text-white">              Create New Goal
              </h2>

              <p className="text-gray-400 mt-2">
                Define objectives and performance targets
              </p>

            </div>

            <div className="
  bg-cyan-500/10
  border border-cyan-500/20
  text-cyan-300
  px-5 py-3
  rounded-2xl
  text-sm
  font-semibold
">            Goal Planning
            </div>

          </div>



          <form
            onSubmit={handleAddGoal}
            className="grid grid-cols-2 gap-6"
          >

            <div>

              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Goal Title
              </label>

              <input
                type="text"
                placeholder="Increase Sales Revenue"
                className="
                
  w-full
  bg-[#0b1220]
  border border-white/10
  text-white
  p-4
  rounded-2xl
  outline-none
  focus:border-cyan-500
 
  focus:ring-4
  focus:ring-cyan-500/10
  transition-all duration-300
"              value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

            </div>



            <div>

              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Thrust Area
              </label>

              <input
                type="text"
                placeholder="Sales / Marketing / HR"
                className="w-full border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 p-4 rounded-2xl outline-none transition-all"
                value={thrustArea}
                onChange={(e) => setThrustArea(e.target.value)}
                required
              />

            </div>



            <div className="col-span-2">

              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Goal Description
              </label>

              <textarea
                placeholder="Describe the objective and expected outcome..."
                className="
  w-full
  h-32
  resize-none
  bg-[#0b1220]
  border border-white/10
  text-white
  p-4
  rounded-2xl
  outline-none
  focus:border-cyan-500
  focus:ring-4
  focus:ring-cyan-500/10
  transition-all duration-300
"              value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />

            </div>



            <div>

              <label className="block text-sm font-semibold text-gray-300 mb-2">
                UoM Type
              </label>

              <select
                className="w-full border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 p-4 rounded-2xl outline-none transition-all"
                value={uomType}
                onChange={(e) => setUomType(e.target.value)}
                required
              >

                <option value="">
                  Select UoM Type
                </option>

                <option value="Min">
                  Min
                </option>

                <option value="Max">
                  Max
                </option>

                <option value="Timeline">
                  Timeline
                </option>

                <option value="Zero">
                  Zero
                </option>

              </select>

            </div>



            <div>

              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Target
              </label>

              <input
                type="number"
                placeholder="100"

                className="w-full border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 p-4 rounded-2xl outline-none transition-all"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                required
              />

            </div>



            <div>

              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Weightage %
              </label>

              <input
                type="number"
                placeholder="20"
                className="w-full border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 p-4 rounded-2xl outline-none transition-all"
                value={weightage}
                onChange={(e) => setWeightage(e.target.value)}
                required
              />

            </div>


            <div className="flex items-end">

              <button
                type="submit"

                disabled={!isGoalWindow}

                className={`
      w-full
      bg-gradient-to-r
      from-blue-600
      to-blue-500
      text-white
      py-4
      rounded-2xl
      font-semibold
      shadow-lg
      transition-all

      ${isGoalWindow

                    ? "hover:scale-[1.02]"

                    : "opacity-50 cursor-not-allowed"
                  }
    `}
              >

                + Add Goal

              </button>

            </div>
          </form>

        </div>
        {/* SEARCH + FILTER */}

        <div className="flex items-center justify-between gap-6 mb-6">




          {/* SEARCH */}

          <input
            type="text"

            placeholder="Search goals..."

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
              setFilterStatus(e.target.value)
            }

            className="bg-[#111827] border border-white/10 text-white px-5 py-4 rounded-2xl outline-none"
          >

            <option value="All">
              All
            </option>

            <option value="Draft">
              Draft
            </option>

            <option value="Submitted">
              Submitted
            </option>

            <option value="Approved">
              Approved
            </option>

            <option value="Returned">
              Returned
            </option>

          </select>

        </div>

        {/* SUBMIT BUTTON */}

        <div className="flex justify-end mb-6">

          <button
            onClick={handleSubmitGoals}
            className="bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-4 rounded-2xl shadow-lg font-semibold hover:scale-[1.02] transition-all"
          >
            Submit Goals
          </button>

        </div>
        {/* KPI INSIGHTS */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">




          {/* PERFORMANCE */}

          <div className="
  bg-[#111827]
  border border-white/10
  rounded-[30px]
  shadow-2xl
  hover:scale-[1.01]
  hover:border-cyan-500/30
  hover:shadow-cyan-500/10
  transition-all duration-300
">

            <p className="text-gray-400 text-sm">
              Performance Score
            </p>

            <h2 className="text-6xl font-black text-cyan-400 mt-4">
              {productivityScore}%
            </h2>

            <p className="text-gray-500 mt-3">
              Based on approvals & completion
            </p>

          </div>





          {/* APPROVED */}

          <div className="bg-[#111827] border border-white/10 rounded-[30px] p-8 shadow-2xl">

            <p className="text-gray-400 text-sm">
              Approved Goals
            </p>

            <h2 className="text-6xl font-black text-green-400 mt-4">
              {approvedCount}
            </h2>

            <p className="text-gray-500 mt-3">
              Successfully approved by manager
            </p>

          </div>





          {/* COMPLETED */}

          <div className="bg-[#111827] border border-white/10 rounded-[30px] p-8 shadow-2xl">

            <p className="text-gray-400 text-sm">
              Completed Check-ins
            </p>

            <h2 className="text-6xl font-black text-yellow-400 mt-4">
              {completedCount}
            </h2>

            <p className="text-gray-500 mt-3">
              Quarterly check-ins completed
            </p>

          </div>

        </div>
        {/* EMPLOYEE ANALYTICS */}

        <div className="grid grid-cols-2 gap-8 mb-8">




          {/* PIE CHART */}

          <div className="bg-[#111827] border border-white/10 rounded-[30px] p-8 shadow-2xl">

            <div className="mb-8">

              <h2 className="text-2xl font-black text-white">
                Goal Status Overview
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
                Personal KPI progress tracking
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

        {/* ACTIVITY TIMELINE */}

        <div className="bg-[#111827] border border-white/10 rounded-[30px] p-8 shadow-2xl mb-8">




          {/* HEADER */}

          <div className="mb-8">

            <h2 className="text-3xl font-black text-white">
              Goal Activity Timeline
            </h2>

            <p className="text-gray-400 mt-2">
              Track your workflow and governance history
            </p>

          </div>





          {/* TIMELINE */}

          <div className="space-y-6">

            {filteredGoals.map((goal) => (

              <div
                key={goal.id}

                className="flex items-start gap-5"
              >




                {/* TIMELINE DOT */}

                <div
                  className={`
            w-5 h-5 rounded-full mt-2

            ${goal.status === "Approved"
                      ? "bg-green-400"
                      : goal.status === "Returned"
                        ? "bg-red-400"
                        : goal.status === "Submitted"
                          ? "bg-yellow-400"
                          : "bg-gray-400"
                    }
          `}
                />





                {/* CONTENT */}

                <div className="flex-1 bg-[#0b1220] border border-white/10 rounded-2xl p-6">

                  <div className="flex items-center justify-between">

                    <div>

                      <h3 className="text-white font-bold text-lg">
                        <div className="flex items-center gap-3">

                          <span>
                            {goal.title}
                          </span>





                          {goal.shared && (

                            <span className="
      bg-cyan-500/10
      border border-cyan-500/20
      text-cyan-300
      px-3 py-1
      rounded-xl
      text-xs
      font-bold
    ">

                              Shared KPI

                            </span>

                          )}

                        </div>
                      </h3>

                      <p className="text-gray-400 mt-1">
                        {goal.thrustArea}
                      </p>

                    </div>





                    <span
                      className={`
                px-4 py-2 rounded-xl text-sm font-semibold

                ${goal.status === "Approved"
                          ? "bg-green-500/20 text-green-400"
                          : goal.status === "Returned"
                            ? "bg-red-500/20 text-red-400"
                            : goal.status === "Submitted"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-gray-500/20 text-gray-300"
                        }
              `}
                    >

                      {goal.status}

                    </span>

                  </div>





                  <div className="mt-5 flex items-center gap-8 text-sm text-gray-500">

                    <p>

                      Created:
                      {" "}
                      {goal.createdAt
                        ? new Date(
                          goal.createdAt
                        ).toLocaleDateString()
                        : "-"
                      }

                    </p>





                    <p>

                      Updated:
                      {" "}
                      {goal.updatedAt
                        ? new Date(
                          goal.updatedAt
                        ).toLocaleDateString()
                        : "-"
                      }

                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>
        {/* GOALS TABLE */}

        <div className="
  bg-[#111827]
  border border-white/10
  backdrop-blur-xl
  rounded-[30px]
  shadow-2xl
  overflow-hidden
  hover:border-cyan-500/20
  hover:shadow-cyan-500/10
  transition-all duration-300
">
          <div className="p-8 border-b border-gray-100 flex justify-between items-center">

            <div>

              <h2 className="text-3xl font-bold text-white">
                My Goals
              </h2>

              <p className="text-gray-400 mt-2">
                Track and manage performance objectives
              </p>

            </div>

          </div>



          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-white/5">
                <tr>

                  <th className="text-left py-5 px-8 text-gray-300 font-semibold">
                    Goal
                  </th>

                  <th className="text-left py-5 px-8 text-gray-300 font-semibold">
                    Weightage
                  </th>

                  <th className="text-left py-5 px-8 text-gray-300 font-semibold">
                    Status
                  </th>

                  <th className="text-left py-5 px-8 text-gray-300 font-semibold">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {goals.length === 0 ? (

                  <tr>

                    <td
                      colSpan="4"
                      className="text-center py-16 text-gray-400 text-lg"
                    >
                      No goals created yet
                    </td>

                  </tr>

                ) : (

                  filteredGoals.map((goal) => (

                    <tr
                      key={goal.id}
                      className="
  border-b border-white/5
  hover:bg-white/[0.03]
  hover:scale-[1.002]
  transition-all duration-300
"                  >

                      <td className="py-6 px-8">

                        <div className="flex items-center">

                          <div className="
  w-12 h-12
  rounded-2xl
  bg-gradient-to-r
  from-blue-600
  to-cyan-500
  flex items-center justify-center
  text-white
  font-bold
  mr-4
  shadow-lg
">                          G
                          </div>

                          <div>

                            <p className="font-semibold text-white">
                              {goal.title}

                              {goal.locked && (
                                <span className="ml-2">
                                  🔒
                                </span>
                              )}

                            </p>

                            <p className="text-sm text-gray-400 mt-1">
                              {goal.thrustArea}
                            </p>

                          </div>

                        </div>

                      </td>



                      <td className="py-6 px-8">

                        <div className="w-full bg-gray-200 rounded-full h-3">

                          <div
                            className="
    h-3
    rounded-full
    bg-gradient-to-r
    from-blue-600
    to-cyan-500
    transition-all duration-500
  "
                            style={{
                              width: `${goal.weightage}%`
                            }}
                          />

                        </div>

                        <p className="mt-2 text-sm font-semibold text-gray-300">
                          {goal.weightage}%
                        </p>

                      </td>



                      <td className="py-6 px-8">

                        <span
                          className={`
                        px-4 py-2 rounded-full text-white text-sm font-semibold

                        ${goal.status === "Approved"
                              ? "bg-green-500"
                              : goal.status === "Submitted"
                                ? "bg-yellow-500"
                                : goal.status === "Returned"
                                  ? "bg-red-500"
                                  : "bg-gray-500"
                            }
                      `}
                        >
                          {goal.status}
                        </span>

                      </td>



                      <td className="py-6 px-8">

                        {!goal.locked && (

                          <button
                            onClick={() => handleDelete(goal.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-medium transition-all"
                          >
                            Delete
                          </button>

                        )}

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>
      </div>
    </DashboardLayout>

  );
}

export default EmployeeDashboard;