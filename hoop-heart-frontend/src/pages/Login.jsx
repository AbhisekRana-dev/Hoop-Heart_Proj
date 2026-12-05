// import React, { useContext, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { Link, useNavigate } from "react-router-dom";
// import { Auth } from "../context/AuthContext";
// import { FaEye, FaEyeSlash, FaLock } from "react-icons/fa";

// const Login = () => {
//   const { login } = useContext(Auth);
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("");

//   const [showPassword, setShowPassword] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!email || !password || !role) {
//       toast.error("Please fill all fields");
//       return;
//     }

//     try {
//       const res = await axios.get(
//         `http://localhost:3000/users?email=${email}&password=${password}&role=${role}`,
//       );

//       if (res.status === 200 && res.data.length > 0) {
//         login(res.data[0]);
//         toast.success("Login Successful");
//         navigate("/");
//       } else {
//         toast.error("Invalid email, password or role");
//       }
//     } catch (error) {
//       toast.error("Login failed");
//     }
//   };

//   return (
//     <div
//       className="
//         min-h-screen
//         flex
//         items-center
//         justify-center
//         px-4
//         py-8
//         bg-[#EEF3FF]
//         dark:bg-[#111827]
//         transition-colors
//         duration-300
//       "
//     >
//       {/* LOGIN CARD */}

//       <div
//         className="
//           w-full
//           max-w-lg
//           bg-white
//           rounded-2xl
//           border-2
//           border-[#D6E3FF]
//           shadow-[0_12px_35px_rgba(86,110,180,0.16)]
//           p-6
//           sm:p-7
//         "
//       >
//         {/* HEADER */}

//         <div className="text-center mb-5">
//           <div
//             className="
//               w-11
//               h-11
//               mx-auto
//               mb-2
//               rounded-full
//               bg-[#EEF4FF]
//               border
//               border-[#D6E3FF]
//               flex
//               items-center
//               justify-center
//             "
//           >
//             <FaLock className="text-blue-600 text-base" />
//           </div>

//           <h1 className="text-2xl font-bold text-[#172033]">Login Account</h1>

//           <p className="text-xs text-gray-500 mt-1">
//             Welcome back! Please login to continue.
//           </p>
//         </div>

//         {/* FORM */}

//         <form onSubmit={handleLogin} className="space-y-3.5">
//           {/* EMAIL */}

//           <div>
//             <label
//               className="
//                 block
//                 text-sm
//                 font-semibold
//                 text-[#263653]
//                 mb-1.5
//               "
//             >
//               Email
//             </label>

//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your email"
//               className="
//                 w-full
//                 h-11
//                 px-4
//                 rounded-xl
//                 border-2
//                 border-[#DCE6F8]
//                 bg-[#FAFCFF]
//                 text-[#172033]
//                 text-sm
//                 placeholder-gray-400
//                 outline-none
//                 focus:border-blue-500
//                 focus:bg-white
//                 focus:ring-2
//                 focus:ring-blue-100
//                 transition
//               "
//             />
//           </div>

//           {/* PASSWORD */}

//           <div>
//             <label
//               className="
//                 block
//                 text-sm
//                 font-semibold
//                 text-[#263653]
//                 mb-1.5
//               "
//             >
//               Password
//             </label>

//             <div className="relative">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Enter your password"
//                 className="
//                   w-full
//                   h-11
//                   px-4
//                   pr-11
//                   rounded-xl
//                   border-2
//                   border-[#DCE6F8]
//                   bg-[#FAFCFF]
//                   text-[#172033]
//                   text-sm
//                   placeholder-gray-400
//                   outline-none
//                   focus:border-blue-500
//                   focus:bg-white
//                   focus:ring-2
//                   focus:ring-blue-100
//                   transition
//                 "
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="
//                   absolute
//                   right-3.5
//                   top-1/2
//                   -translate-y-1/2
//                   text-gray-400
//                   hover:text-blue-600
//                   transition
//                 "
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>
//           </div>

//           {/* ROLE */}

//           <div>
//             <label
//               className="
//                 block
//                 text-sm
//                 font-semibold
//                 text-[#263653]
//                 mb-2
//               "
//             >
//               Select Role
//             </label>

//             <div className="flex justify-center gap-3">
//               {/* USER */}

//               <label
//                 className={`
//                   flex
//                   items-center
//                   gap-2
//                   px-5
//                   py-2
//                   rounded-xl
//                   border-2
//                   cursor-pointer
//                   text-sm
//                   transition
//                   ${
//                     role === "user"
//                       ? "border-blue-500 bg-blue-50 text-blue-700"
//                       : "border-[#DCE6F8] bg-[#FAFCFF] text-[#263653]"
//                   }
//                 `}
//               >
//                 <input
//                   type="radio"
//                   name="role"
//                   value="user"
//                   checked={role === "user"}
//                   onChange={(e) => setRole(e.target.value)}
//                   className="w-4 h-4 accent-blue-600"
//                 />
//                 User
//               </label>

//               {/* ADMIN */}

//               <label
//                 className={`
//                   flex
//                   items-center
//                   gap-2
//                   px-5
//                   py-2
//                   rounded-xl
//                   border-2
//                   cursor-pointer
//                   text-sm
//                   transition
//                   ${
//                     role === "admin"
//                       ? "border-blue-500 bg-blue-50 text-blue-700"
//                       : "border-[#DCE6F8] bg-[#FAFCFF] text-[#263653]"
//                   }
//                 `}
//               >
//                 <input
//                   type="radio"
//                   name="role"
//                   value="admin"
//                   checked={role === "admin"}
//                   onChange={(e) => setRole(e.target.value)}
//                   className="w-4 h-4 accent-blue-600"
//                 />
//                 Admin
//               </label>
//             </div>
//           </div>

//           {/* LOGIN BUTTON */}

//           <button
//             type="submit"
//             className="
//               w-full
//               h-11
//               rounded-xl
//               bg-blue-600
//               text-white
//               text-sm
//               font-semibold
//               shadow-md
//               shadow-blue-200
//               hover:bg-blue-700
//               transition
//             "
//           >
//             Login
//           </button>
//         </form>

//         {/* SIGN UP */}

//         <div
//           className="
//             mt-4
//             pt-3
//             border-t
//             border-[#E4EBF8]
//             text-center
//           "
//         >
//           <p className="text-xs text-[#52627A]">
//             Don't have an account?{" "}
//             <Link
//               to="/signup"
//               className="
//                 font-semibold
//                 text-blue-600
//                 hover:text-blue-700
//                 hover:underline
//               "
//             >
//               Sign Up
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
import React, { useContext, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaSignInAlt } from "react-icons/fa";
import { Auth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useContext(Auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      const response = await axios.get(
        `https://abhira-aura-api.onrender.com/users?email=${encodeURIComponent(
          email.trim(),
        )}&password=${encodeURIComponent(password)}`,
      );

      if (!response.data || response.data.length === 0) {
        toast.error("password is incorrect");
        return;
      }

      const user = response.data[0];

      /*
        Keep the role stored in db.json.

        Example:
        role: "user"  -> normal user
        role: "admin" -> admin
      */
      login(user);

      toast.success("Login successful");

      const returnTo = location.state?.returnTo;

      if (returnTo) {
        navigate(returnTo);
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error(" Password is incorrect");
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-4
        py-7
        bg-[#EEF3FF]
        dark:bg-[#111827]
        transition-colors
        duration-300
      "
    >
      {/* LOGIN CARD */}

      <div
        className="
          w-full
          max-w-lg
          bg-white
          dark:bg-[#172033]
          rounded-2xl
          border-2
          border-[#D6E3FF]
          dark:border-[#33476b]
          shadow-[0_12px_35px_rgba(86,110,180,0.16)]
          p-6
          sm:p-7
        "
      >
        {/* HEADER */}

        <div className="text-center mb-5">
          <div
            className="
              w-11
              h-11
              mx-auto
              mb-2
              rounded-full
              bg-[#EEF4FF]
              dark:bg-[#1d2b43]
              border
              border-[#D6E3FF]
              dark:border-[#3B5B92]
              flex
              items-center
              justify-center
            "
          >
            <FaSignInAlt className="text-blue-600 text-base" />
          </div>

          <h1 className="text-2xl font-bold text-[#172033] dark:text-white">
            Login
          </h1>

          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Login to your Abhira & Aura account.
          </p>
        </div>

        {/* FORM */}

        <form onSubmit={handleLogin} className="space-y-4">
          {/* EMAIL */}

          <div>
            <label
              className="
                block
                text-sm
                font-semibold
                text-[#263653]
                dark:text-gray-200
                mb-1.5
              "
            >
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="
                w-full
                h-10.5
                px-4
                rounded-xl
                border-2
                border-[#DCE6F8]
                dark:border-[#3B5B92]
                bg-[#FAFCFF]
                dark:bg-[#111827]
                text-[#172033]
                dark:text-white
                text-sm
                placeholder-gray-400
                outline-none
                focus:border-blue-500
                focus:bg-white
                dark:focus:bg-[#172033]
                focus:ring-2
                focus:ring-blue-100
                transition
              "
            />
          </div>

          {/* PASSWORD */}

          <div>
            <label
              className="
                block
                text-sm
                font-semibold
                text-[#263653]
                dark:text-gray-200
                mb-1.5
              "
            >
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="
                  w-full
                  h-10.5
                  px-4
                  pr-11
                  rounded-xl
                  border-2
                  border-[#DCE6F8]
                  dark:border-[#3B5B92]
                  bg-[#FAFCFF]
                  dark:bg-[#111827]
                  text-[#172033]
                  dark:text-white
                  text-sm
                  placeholder-gray-400
                  outline-none
                  focus:border-blue-500
                  focus:bg-white
                  dark:focus:bg-[#172033]
                  focus:ring-2
                  focus:ring-blue-100
                  transition
                "
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="
                  absolute
                  right-3.5
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                  hover:text-blue-600
                  transition
                "
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="
              w-full
              h-11
              rounded-xl
              bg-blue-600
              text-white
              text-sm
              font-semibold
              shadow-md
              shadow-blue-200
              hover:bg-blue-700
              hover:shadow-lg
              transition
            "
          >
            Login
          </button>
        </form>

        {/* SIGNUP LINK */}

        <div
          className="
            mt-4
            pt-4
            border-t
            border-[#E4EBF8]
            dark:border-[#33476b]
            text-center
          "
        >
          <p className="text-xs text-[#52627A] dark:text-gray-400">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="
                font-semibold
                text-blue-600
                hover:text-blue-700
                hover:underline
              "
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
