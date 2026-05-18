import { useNavigate } from "react-router-dom";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function DashboardLayout({ children, title }) {

  const navigate = useNavigate();

  const location = useLocation();

  const { userRole } = useAuth();




  const handleLogout = () => {

    navigate("/");

  };




  return (

    <div className="flex min-h-screen bg-[#050816] text-white overflow-hidden">




      {/* SIDEBAR */}

      <div className="w-[280px] bg-[#0b1220] border-r border-white/10 flex flex-col justify-between relative overflow-hidden">




        {/* BACKGROUND EFFECTS */}

        <div className="absolute top-[-120px] left-[-120px] w-[260px] h-[260px] rounded-full bg-blue-500/20 blur-3xl"></div>

        <div className="absolute bottom-[-120px] right-[-120px] w-[260px] h-[260px] rounded-full bg-cyan-500/10 blur-3xl"></div>




        <div className="relative z-10">




          {/* LOGO */}

          <div className="p-8 border-b border-white/10">

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-2xl font-black shadow-2xl">
                Q
              </div>

              <div>

                <h1 className="text-3xl font-black">
                  QuestFlow
                </h1>

                <p className="text-gray-400 text-sm mt-1">
                  Enterprise Goal Suite
                </p>

              </div>

            </div>

          </div>





          {/* MENU */}

          <div className="p-6">

            <p className="text-gray-500 text-xs uppercase tracking-widest mb-6">
              Main Menu
            </p>





            <ul className="space-y-3">




              {/* EMPLOYEE */}

              {userRole === "employee" && (

                <>

                  <Link to="/employee">

                    <li
                      className={`
                        flex items-center gap-4 px-5 py-4 rounded-2xl cursor-pointer transition-all font-medium

                        ${location.pathname === "/employee"
                          ? "bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg"
                          : "hover:bg-white/5 text-gray-300"
                        }
                      `}
                    >

                      <span className="text-xl">
                        📊
                      </span>

                      Dashboard

                    </li>

                  </Link>





                  <Link to="/checkins">

                    <li
                      className={`
                        flex items-center gap-4 px-5 py-4 rounded-2xl cursor-pointer transition-all font-medium

                        ${location.pathname === "/checkins"
                          ? "bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg"
                          : "hover:bg-white/5 text-gray-300"
                        }
                      `}
                    >

                      <span className="text-xl">
                        ✅
                      </span>

                      Check-ins

                    </li>

                  </Link>

                </>

              )}






              {/* MANAGER */}

              {userRole === "manager" && (

                <>

                  <Link to="/manager">

                    <li
                      className={`
                        flex items-center gap-4 px-5 py-4 rounded-2xl cursor-pointer transition-all font-medium

                        ${location.pathname === "/manager"
                          ? "bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg"
                          : "hover:bg-white/5 text-gray-300"
                        }
                      `}
                    >

                      <span className="text-xl">
                        👨‍💼
                      </span>

                      Dashboard

                    </li>

                  </Link>

                </>

              )}






              {/* ADMIN */}

              {userRole === "admin" && (

                <>

                  <Link to="/admin">

                    <li
                      className={`
                        flex items-center gap-4 px-5 py-4 rounded-2xl cursor-pointer transition-all font-medium

                        ${location.pathname === "/admin"
                          ? "bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg"
                          : "hover:bg-white/5 text-gray-300"
                        }
                      `}
                    >

                      <span className="text-xl">
                        📈
                      </span>

                      Dashboard

                    </li>

                  </Link>





                  <Link to="/audit-logs">

                    <li
                      className={`
                        flex items-center gap-4 px-5 py-4 rounded-2xl cursor-pointer transition-all font-medium

                        ${location.pathname === "/audit-logs"
                          ? "bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg"
                          : "hover:bg-white/5 text-gray-300"
                        }
                      `}
                    >

                      <span className="text-xl">
                        📝
                      </span>

                      Audit Logs

                    </li>

                  </Link>

                </>

              )}

            </ul>

          </div>

        </div>





        {/* USER CARD */}

        <div className="p-6 border-t border-white/10 relative z-10">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-5 backdrop-blur-lg">

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-xl font-bold">
                {userRole?.charAt(0).toUpperCase()}
              </div>

              <div>

                <p className="font-bold capitalize text-lg">
                  {userRole}
                </p>

                <p className="text-gray-400 text-sm">
                  Active Session
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>






      {/* MAIN CONTENT */}

      <div className="flex-1 flex flex-col overflow-hidden">




        {/* TOPBAR */}

        <div className="h-[95px] bg-[#0b1220]/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-10">

          <div>

            <h2 className="text-3xl font-black">
              {title}
            </h2>

            <p className="text-gray-400 mt-1">
              Enterprise Goal Tracking Dashboard
            </p>

          </div>





          <div className="flex items-center gap-5">

            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-xl">
              🔔
            </div>





            <button
              onClick={handleLogout}
              className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-xl hover:scale-[1.03] transition-all"
            >
              Logout
            </button>

          </div>

        </div>





        {/* PAGE */}

        <div className="flex-1 overflow-y-auto bg-[#050816] p-8">

          {children}

        </div>

      </div>

    </div>

  );
}

export default DashboardLayout;