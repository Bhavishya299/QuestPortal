import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import DashboardLayout from "../../layouts/DashboardLayout";

import {
  getGoals,
  subscribeGoals,
  updateGoal,
syncSharedGoalProgress
} from "../../services/goalService";

function Checkins() {

  const [goals, setGoals] = useState([]);

  const [search, setSearch] =
    useState("");

  const [filterStatus, setFilterStatus] =
    useState("All");





  // CHECK-IN WINDOW

  const currentMonth =
    new Date().getMonth() + 1;





  const isCheckinWindow =

    currentMonth === 7 ||   // July
    currentMonth === 10 ||  // October
    currentMonth === 1 ||   // January
    currentMonth === 3 ||   // March
    currentMonth === 4;     // April





  // FETCH GOALS

  const fetchGoals = async () => {

    try {

      const data = await getGoals();





      const approvedGoals = data.filter(
        goal => goal.approved === true
      );





      const safeGoals = approvedGoals.map(goal => ({

        ...goal,

        actualAchievement:
          goal.actualAchievement ?? "",

        progress:
          goal.progress ?? 0,

        checkInStatus:
          goal.checkInStatus ??
          "Not Started"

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

      const approvedGoals =
        data.filter(
          goal =>
            goal.approved === true
        );





      const safeGoals =
        approvedGoals.map(goal => ({

          ...goal,

          actualAchievement:
            goal.actualAchievement ?? "",

          progress:
            goal.progress ?? 0,

          checkInStatus:
            goal.checkInStatus ??
            "Not Started"

        }));





      setGoals(safeGoals);

    });





  return () => unsubscribe();

}, []);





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

        : goal.checkInStatus ===
          filterStatus;





    return (
      matchesSearch &&
      matchesFilter
    );
  });





  // UPDATE CHECK-IN

  const handleCheckinUpdate = async (goal) => {

    try {

     let progress = 0;





// MIN (HIGHER IS BETTER)

if (

  goal.uomType === "Min"

) {

  progress =

    (
      Number(
        goal.actualAchievement
      )

      /

      Number(goal.target)

    ) * 100;
}





// MAX (LOWER IS BETTER)

else if (

  goal.uomType === "Max"

) {

  progress =

    (
      Number(goal.target)

      /

      Number(
        goal.actualAchievement
      )

    ) * 100;
}





// ZERO-BASED

else if (

  goal.uomType === "Zero"

) {

  progress =

    Number(
      goal.actualAchievement
    ) === 0

      ? 100

      : 0;
}





// TIMELINE

else if (

  goal.uomType === "Timeline"

) {

  const today =
    new Date();





  const deadline =
    new Date(goal.target);





  progress =

    today <= deadline

      ? 100

      : 0;
}





// SAFETY

if (progress > 100) {

  progress = 100;
}





if (

  progress < 0 ||

  isNaN(progress)

) {

  progress = 0;
}




      await updateGoal(goal.id, {

        actualAchievement:
          goal.actualAchievement,

        progress:
          progress.toFixed(0),

        checkInStatus:
          goal.checkInStatus

      });

if (
  goal.shared &&
  goal.sharedGoalId
) {

  await syncSharedGoalProgress(

    goal.sharedGoalId,

    {

      actualAchievement:
        goal.actualAchievement,

      progress:
        progress.toFixed(0),

      checkInStatus:
        goal.checkInStatus

    }

  );
}



      fetchGoals();

      toast.success(
        "Check-in updated"
      );

    }

    catch (error) {

      console.log(error);

      toast.error(
        "Failed to update check-in"
      );

    }
  };





  // KPI DATA

  const completedGoals =

    goals.filter(

      goal =>
        goal.checkInStatus ===
        "Completed"

    ).length;





  const onTrackGoals =

    goals.filter(

      goal =>
        goal.checkInStatus ===
        "On Track"

    ).length;





  const averageProgress =

    goals.length > 0

      ? Math.floor(

          goals.reduce(

            (acc, goal) =>

              acc +
              Number(goal.progress || 0),

            0

          ) / goals.length

        )

      : 0;





  return (

    <DashboardLayout title="Quarterly Check-ins">




      {/* CHECKIN WINDOW ALERT */}

      {!isCheckinWindow && (

        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-6 py-5 rounded-3xl mb-8 shadow-xl">

          <h2 className="font-bold text-lg">
            Check-ins are currently closed
          </h2>

          <p className="mt-2 text-red-300">
            Active windows:
            July, October, January,
            March & April.
          </p>

        </div>

      )}






      {/* TOP STATS */}

      <div className="grid grid-cols-4 gap-6 mb-8">




        {/* APPROVED */}

        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-6 shadow-2xl">

          <p className="text-white/70 text-sm">
            Approved Goals
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            {goals.length}
          </h2>

        </div>





        {/* COMPLETED */}

        <div className="bg-[#0b1220] border border-white/10 rounded-3xl p-6 shadow-2xl">

          <p className="text-gray-400 text-sm">
            Completed Goals
          </p>

          <h2 className="text-5xl font-black text-green-400 mt-4">
            {completedGoals}
          </h2>

        </div>





        {/* ON TRACK */}

        <div className="bg-[#0b1220] border border-white/10 rounded-3xl p-6 shadow-2xl">

          <p className="text-gray-400 text-sm">
            On Track
          </p>

          <h2 className="text-5xl font-black text-yellow-400 mt-4">
            {onTrackGoals}
          </h2>

        </div>





        {/* AVG */}

        <div className="bg-[#0b1220] border border-white/10 rounded-3xl p-6 shadow-2xl">

          <p className="text-gray-400 text-sm">
            Avg Progress
          </p>

          <h2 className="text-5xl font-black text-cyan-400 mt-4">
            {averageProgress}%
          </h2>

        </div>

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
            setFilterStatus(
              e.target.value
            )
          }

          className="bg-[#111827] border border-white/10 text-white px-5 py-4 rounded-2xl outline-none"
        >

          <option value="All">
            All
          </option>

          <option value="Not Started">
            Not Started
          </option>

          <option value="On Track">
            On Track
          </option>

          <option value="Completed">
            Completed
          </option>

        </select>

      </div>





      {/* MAIN TABLE */}

      <div className="bg-[#0b1220] border border-white/10 rounded-[30px] overflow-hidden shadow-2xl">




        {/* HEADER */}

        <div className="p-8 border-b border-white/10 flex items-center justify-between">

          <div>

            <h2 className="text-3xl font-black text-white">
              Goal Check-ins
            </h2>

            <p className="text-gray-400 mt-2">
              Update quarterly progress and achievements
            </p>

          </div>





          <div className="bg-blue-500/10 border border-blue-500/20 text-cyan-300 px-5 py-3 rounded-2xl font-semibold">

            Quarterly Review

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
                  Target
                </th>

                <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                  Achievement
                </th>

                <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                  Status
                </th>

                <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                  Progress
                </th>

                <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                  Action
                </th>

              </tr>

            </thead>





            <tbody>

              {filteredGoals.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center py-20 text-gray-500 text-lg"
                  >

                    No goals found

                  </td>

                </tr>

              ) : (

                filteredGoals.map((goal, index) => (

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





                    {/* TARGET */}

                    <td className="py-6 px-8 text-white font-semibold">

                      {goal.target}

                    </td>





                    {/* ACHIEVEMENT */}

                    <td className="py-6 px-8">

                      <input
                        type="number"

                        disabled={!isCheckinWindow}

                        className={`
                          bg-[#111827] border border-white/10 text-white p-4 rounded-2xl outline-none transition-all w-[140px]

                          ${isCheckinWindow
                            ? "focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10"
                            : "opacity-50 cursor-not-allowed"
                          }
                        `}

                        value={
                          goal.actualAchievement
                        }

                        onChange={(e) => {

                          const updatedGoals =
                            [...goals];

                          updatedGoals[index]
                            .actualAchievement =
                            e.target.value;

                          setGoals(updatedGoals);
                        }}
                      />

                    </td>





                    {/* STATUS */}

                    <td className="py-6 px-8">

                      <select
                        disabled={!isCheckinWindow}

                        className={`
                          bg-[#111827] border border-white/10 text-white p-4 rounded-2xl outline-none transition-all

                          ${isCheckinWindow
                            ? "focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10"
                            : "opacity-50 cursor-not-allowed"
                          }
                        `}

                        value={
                          goal.checkInStatus
                        }

                        onChange={(e) => {

                          const updatedGoals =
                            [...goals];

                          updatedGoals[index]
                            .checkInStatus =
                            e.target.value;

                          setGoals(updatedGoals);
                        }}
                      >

                        <option>
                          Not Started
                        </option>

                        <option>
                          On Track
                        </option>

                        <option>
                          Completed
                        </option>

                      </select>

                    </td>





                    {/* PROGRESS */}

                    <td className="py-6 px-8">

                      <div className="flex items-center gap-4">

                        <div className="w-[130px] h-3 bg-white/10 rounded-full overflow-hidden">

                          <div
                            className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full"

                            style={{
                              width:
                                `${goal.progress || 0}%`
                            }}
                          />

                        </div>





                        <span className="text-white font-bold">

                          {goal.progress || 0}%

                        </span>

                      </div>

                    </td>





                    {/* ACTION */}

                    <td className="py-6 px-8">

                      <button
                        disabled={!isCheckinWindow}

                        onClick={() =>
                          handleCheckinUpdate(goal)
                        }

                        className={`
                          text-white px-6 py-3 rounded-2xl font-semibold shadow-xl transition-all

                          ${isCheckinWindow
                            ? "bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-[1.03]"
                            : "bg-gray-600 cursor-not-allowed opacity-50"
                          }
                        `}
                      >

                        Update

                      </button>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Checkins;