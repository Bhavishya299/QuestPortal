import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";

import {
  loginUser,
  signupUser
} from "../../services/authService";

function Login() {

  const navigate = useNavigate();

  const { setUserRole } = useAuth();




  // LOGIN STATES

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");




  // SIGNUP STATES

  const [fullName, setFullName] = useState("");

  const [signupEmail, setSignupEmail] = useState("");

  const [signupPassword, setSignupPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [role, setRole] = useState("employee");




  // TOGGLE

  const [isSignup, setIsSignup] = useState(false);





  // LOGIN

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const data = await loginUser(
        loginEmail,
        loginPassword
      );

      const role = data.role;

      setUserRole(role);




      if (role === "employee") {

        navigate("/employee");

      }

      else if (role === "manager") {

        navigate("/manager");

      }

      else if (role === "admin") {

        navigate("/admin");

      }

      else {

        toast.error("Role not found");

      }

    }

    catch (error) {

      toast.error(error.message);

    }
  };





  // SIGNUP

  const handleSignup = async (e) => {

    e.preventDefault();




    if (signupPassword !== confirmPassword) {

      toast.error("Passwords do not match");

      return;

    }




    try {

      await signupUser(
        signupEmail,
        signupPassword,
        role,
        fullName
      );

      toast.success(
        "Account created successfully"
      );




      // RESET

      setFullName("");

      setSignupEmail("");

      setSignupPassword("");

      setConfirmPassword("");

      setRole("employee");




      setIsSignup(false);

    }

    catch (error) {

      toast.error(error.message);

    }
  };




  return (

    <div className="min-h-screen bg-[#07111f] flex items-center justify-center p-6 overflow-hidden">

      <div className="w-full max-w-7xl min-h-[760px] bg-[#111827] rounded-[40px] overflow-hidden shadow-2xl grid lg:grid-cols-2 border border-gray-800">




        {/* LEFT SECTION */}

        <div className="relative bg-gradient-to-br from-[#2563eb] via-[#3b82f6] to-[#06b6d4] overflow-hidden p-10 lg:p-14 flex flex-col justify-between">




          {/* ABSTRACT CORNERS */}

          <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#07111f] rounded-br-[120px] z-20"></div>

          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#07111f] rounded-tl-[120px] z-20"></div>





          {/* BACKGROUND SHAPES */}

          <div className="absolute -top-20 -left-20 w-[520px] h-[520px] bg-white/10 rounded-full"></div>

          <div className="absolute top-0 left-0 w-40 h-4 bg-white/20 rounded-r-full"></div>

          <div className="absolute top-8 left-0 w-24 h-4 bg-white/20 rounded-r-full"></div>

          <div className="absolute bottom-12 -right-6 w-40 h-8 bg-white/20 rounded-l-full"></div>





          {/* HUGE LETTER */}

          <div className="absolute top-24 left-0 text-[260px] lg:text-[300px] font-black text-white/10 leading-none select-none pointer-events-none">
            Q
          </div>





          {/* LOGO */}

          <div className="relative z-30 flex items-center gap-4">

            <div className="w-16 h-16 rounded-3xl bg-white text-[#2563eb] flex items-center justify-center text-3xl font-black shadow-2xl">
              Q
            </div>

            <div>

              <h1 className="text-4xl font-black text-white">
                QuestFlow
              </h1>

              <p className="text-white/80 text-sm mt-1">
                Enterprise Goal Management
              </p>

            </div>

          </div>





          {/* CONTENT */}

          <div className="relative z-30 max-w-md mt-10">

            <div className="mb-14">

              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-lg border border-white/20 px-5 py-2 rounded-full text-sm text-white mb-8">

                Smart Performance Tracking

              </div>





              <h2 className="text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6">

                Build.
                <br />
                Track.
                <br />
                Achieve.

              </h2>





              <p className="text-white/80 text-lg leading-relaxed max-w-md">

                Enterprise platform for goals,
                reviews and performance tracking.

              </p>

            </div>





            {/* STATS */}

            <div className="grid grid-cols-2 gap-5 mt-12">

              <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-6 border border-white/10">

                <p className="text-white/70 text-sm">
                  Goal Completion
                </p>

                <h3 className="text-4xl lg:text-5xl font-bold text-white mt-4">
                  92%
                </h3>

              </div>



              <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-6 border border-white/10">

                <p className="text-white/70 text-sm">
                  Active Reviews
                </p>

                <h3 className="text-4xl lg:text-5xl font-bold text-white mt-4">
                  Q2
                </h3>

              </div>

            </div>

          </div>

        </div>





        {/* RIGHT SECTION */}

        <div className="bg-[#111827] flex items-center justify-center p-8 lg:p-14">

          <div className="w-full max-w-md">




            {/* TOGGLE */}

            <div className="inline-flex bg-[#1f2937] rounded-2xl p-1 border border-gray-700 mb-10">

              <button
                onClick={() => setIsSignup(false)}

                className={`
                  px-8 py-3 rounded-2xl font-semibold transition-all

                  ${!isSignup
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-xl"
                    : "text-gray-400"
                  }
                `}
              >
                Login
              </button>



              <button
                onClick={() => setIsSignup(true)}

                className={`
                  px-8 py-3 rounded-2xl font-semibold transition-all

                  ${isSignup
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-xl"
                    : "text-gray-400"
                  }
                `}
              >
                Signup
              </button>

            </div>





            {/* HEADING */}

            <div className="mb-8">

              <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">

                {isSignup
                  ? "Create Account"
                  : "Welcome Back"
                }

              </h2>

              <p className="text-gray-400 text-lg leading-relaxed">

                {isSignup
                  ? "Create your account in less than a minute."
                  : "Login to access your dashboard."
                }

              </p>

            </div>





            {/* LOGIN FORM */}

            {!isSignup ? (

              <form
                onSubmit={handleLogin}
                className="space-y-6"
              >

                <input
                  type="email"
                  placeholder="Enter Email Address"

                  value={loginEmail}

                  onChange={(e) =>
                    setLoginEmail(e.target.value)
                  }

                  className="w-full bg-[#1f2937] border border-gray-700 text-white placeholder-gray-400 p-5 rounded-2xl outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all"
                />





                <input
                  type="password"
                  placeholder="Enter Password"

                  value={loginPassword}

                  onChange={(e) =>
                    setLoginPassword(e.target.value)
                  }

                  className="w-full bg-[#1f2937] border border-gray-700 text-white placeholder-gray-400 p-5 rounded-2xl outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all"
                />





                <button
                  type="submit"

                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-5 rounded-2xl font-bold text-lg shadow-2xl hover:scale-[1.02] transition-all"
                >
                  Login
                </button>

              </form>

            ) : (

              /* SIGNUP FORM */

              <form
                onSubmit={handleSignup}
                className="space-y-5"
              >

                <input
                  type="text"
                  placeholder="Full Name"

                  value={fullName}

                  onChange={(e) =>
                    setFullName(e.target.value)
                  }

                  className="w-full bg-[#1f2937] border border-gray-700 text-white placeholder-gray-400 p-4 rounded-2xl outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all"
                />





                <input
                  type="email"
                  placeholder="Email Address"

                  value={signupEmail}

                  onChange={(e) =>
                    setSignupEmail(e.target.value)
                  }

                  className="w-full bg-[#1f2937] border border-gray-700 text-white placeholder-gray-400 p-4 rounded-2xl outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all"
                />





                <input
                  type="password"
                  placeholder="Password"

                  value={signupPassword}

                  onChange={(e) =>
                    setSignupPassword(e.target.value)
                  }

                  className="w-full bg-[#1f2937] border border-gray-700 text-white placeholder-gray-400 p-4 rounded-2xl outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all"
                />





                <input
                  type="password"
                  placeholder="Confirm Password"

                  value={confirmPassword}

                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }

                  className="w-full bg-[#1f2937] border border-gray-700 text-white placeholder-gray-400 p-4 rounded-2xl outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all"
                />





                <select
                  value={role}

                  onChange={(e) =>
                    setRole(e.target.value)
                  }

                  className="w-full bg-[#1f2937] border border-gray-700 text-white p-4 rounded-2xl outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all"
                >

                  <option value="employee">
                    Employee
                  </option>

                  <option value="manager">
                    Manager
                  </option>

                  <option value="admin">
                    Admin
                  </option>

                </select>






                <button
                  type="submit"

                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-4 rounded-2xl font-bold text-lg shadow-2xl hover:scale-[1.02] transition-all"
                >
                  Create Account
                </button>

              </form>

            )}






            {/* FOOTER */}

            <div className="mt-10 pt-6 border-t border-gray-800">

              <p className="text-gray-500 text-sm text-center">

                QuestFlow Enterprise Performance Suite

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;