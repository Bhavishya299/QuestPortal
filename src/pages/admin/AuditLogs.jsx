import { useEffect, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import { getAuditLogs } from "../../services/auditService";

function AuditLogs() {

  const [logs, setLogs] = useState([]);




  const fetchLogs = async () => {

    const data = await getAuditLogs();

    setLogs(data);
  };




  useEffect(() => {

    fetchLogs();

  }, []);





  return (

    <DashboardLayout title="Audit Logs">




      {/* TOP STATS */}

      <div className="grid grid-cols-3 gap-6 mb-8">




        {/* TOTAL LOGS */}

        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-6 shadow-2xl">

          <p className="text-white/70 text-sm">
            Total Logs
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            {logs.length}
          </h2>

        </div>





        {/* ACTIONS */}

        <div className="bg-[#0b1220] border border-white/10 rounded-3xl p-6 shadow-2xl">

          <p className="text-gray-400 text-sm">
            System Actions
          </p>

          <h2 className="text-5xl font-black text-cyan-400 mt-4">

            {
              [...new Set(
                logs.map(log => log.action)
              )].length
            }

          </h2>

        </div>





        {/* ACTIVE MONITORING */}

        <div className="bg-[#0b1220] border border-white/10 rounded-3xl p-6 shadow-2xl">

          <p className="text-gray-400 text-sm">
            Monitoring Status
          </p>

          <h2 className="text-5xl font-black text-green-400 mt-4">
            Live
          </h2>

        </div>

      </div>





      {/* MAIN PANEL */}

      <div className="bg-[#0b1220] border border-white/10 rounded-[30px] overflow-hidden shadow-2xl">




        {/* HEADER */}

        <div className="p-8 border-b border-white/10 flex items-center justify-between">

          <div>

            <h2 className="text-3xl font-black text-white">
              System Audit Trail
            </h2>

            <p className="text-gray-400 mt-2">
              Track system activities, approvals and governance actions
            </p>

          </div>





          <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-5 py-3 rounded-2xl font-semibold">
            Live Tracking Enabled
          </div>

        </div>





        {/* TABLE */}

        <div className="overflow-x-auto">

          <table className="w-full">




            <thead className="bg-white/5">

              <tr>

                <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                  Action
                </th>

                <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                  User
                </th>

                <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                  Goal ID
                </th>

                <th className="text-left py-6 px-8 text-gray-300 font-semibold">
                  Timestamp
                </th>

              </tr>

            </thead>





            <tbody>

              {logs.length === 0 ? (

                <tr>

                  <td
                    colSpan="4"
                    className="text-center py-20 text-gray-500 text-lg"
                  >

                    No audit logs available

                  </td>

                </tr>

              ) : (

                logs.map((log) => (

                  <tr
                    key={log.id}
                    className="border-b border-white/5 hover:bg-white/[0.03] transition-all"
                  >




                    {/* ACTION */}

                    <td className="py-6 px-8">

                      <div className="flex items-center gap-4">

                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white font-black text-lg shadow-xl">
                          ⚡
                        </div>

                        <div>

                          <p className="font-bold text-white text-lg">
                            {log.action}
                          </p>

                          <p className="text-gray-400 text-sm mt-1">
                            System Event
                          </p>

                        </div>

                      </div>

                    </td>





                    {/* USER */}

                    <td className="py-6 px-8">

                      <div className="bg-white/5 border border-white/10 px-5 py-3 rounded-2xl inline-block text-white font-semibold">
                        {log.user}
                      </div>

                    </td>





                    {/* GOAL ID */}

                    <td className="py-6 px-8">

                      <div className="bg-cyan-500/10 border border-cyan-500/20 px-5 py-3 rounded-2xl inline-block text-cyan-300 font-mono text-sm">
                        {log.goalId}
                      </div>

                    </td>





                    {/* TIMESTAMP */}

                    <td className="py-6 px-8">

                      <div className="text-gray-300 font-medium">
                        {log.timestamp}
                      </div>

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

export default AuditLogs;