// // // // import React, { useState } from "react";
// // // // import axios from "axios";
// // // // import toast from "react-hot-toast";
// // // // import { Link, useNavigate } from "react-router-dom";
// // // // import { FaEye, FaEyeSlash, FaUserPlus, FaCheck } from "react-icons/fa";

// // // // const SignUp = () => {
// // // //   const navigate = useNavigate();

// // // //   const [name, setName] = useState("");
// // // //   const [email, setEmail] = useState("");
// // // //   const [password, setPassword] = useState("");
// // // //   const [confirmPassword, setConfirmPassword] = useState("");

// // // //   const [showPassword, setShowPassword] = useState(false);
// // // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

// // // //   /*
// // // //     This becomes true only after the user clicks
// // // //     "Create Account" once.

// // // //     Before that:
// // // //     - No red validation messages.
// // // //     - User can type normally.
// // // //   */
// // // //   const [submitAttempted, setSubmitAttempted] = useState(false);

// // // //   // ============================================================
// // // //   // PASSWORD VALIDATION
// // // //   // ============================================================

// // // //   const isPasswordValid =
// // // //     password.length >= 8 &&
// // // //     /^[A-Z]/.test(password) &&
// // // //     /[^A-Za-z0-9]/.test(password) &&
// // // //     /\d/.test(password);

// // // //   // ============================================================
// // // //   // NAME VALIDATION
// // // //   // ============================================================

// // // //   const isNameValid = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(name.trim());

// // // //   // ============================================================
// // // //   // CONFIRM PASSWORD VALIDATION
// // // //   // ============================================================

// // // //   const passwordsMatch =
// // // //     password !== "" && confirmPassword !== "" && password === confirmPassword;

// // // //   const passwordsDoNotMatch =
// // // //     password !== "" && confirmPassword !== "" && password !== confirmPassword;

// // // //   // ============================================================
// // // //   // SIGNUP
// // // //   // ============================================================

// // // //   const handleSignup = async (e) => {
// // // //     e.preventDefault();

// // // //     /*
// // // //       Start displaying validation errors only after
// // // //       Create Account is clicked.
// // // //     */
// // // //     setSubmitAttempted(true);

// // // //     // ----------------------------------------------------------
// // // //     // EMPTY FIELD CHECK
// // // //     // ----------------------------------------------------------

// // // //     if (!name.trim() || !email.trim() || !password || !confirmPassword) {
// // // //       toast.error("Please fill all fields");
// // // //       return;
// // // //     }

// // // //     // ----------------------------------------------------------
// // // //     // NAME CHECK
// // // //     // ----------------------------------------------------------

// // // //     if (!isNameValid) {
// // // //       toast.error("Name should contain letters only");
// // // //       return;
// // // //     }

// // // //     // ----------------------------------------------------------
// // // //     // PASSWORD FORMAT CHECK
// // // //     // ----------------------------------------------------------

// // // //     if (!isPasswordValid) {
// // // //       return;
// // // //     }

// // // //     // ----------------------------------------------------------
// // // //     // CONFIRM PASSWORD CHECK
// // // //     // ----------------------------------------------------------

// // // //     if (password !== confirmPassword) {
// // // //       return;
// // // //     }

// // // //     // ----------------------------------------------------------
// // // //     // CHECK EXISTING EMAIL
// // // //     // ----------------------------------------------------------

// // // //     try {
// // // //       const existingUser = await axios.get(
// // // //         `http://localhost:3000/users?email=${encodeURIComponent(email.trim())}`,
// // // //       );

// // // //       if (existingUser.data.length > 0) {
// // // //         toast.error("Email already registered");
// // // //         return;
// // // //       }

// // // //       // --------------------------------------------------------
// // // //       // CREATE USER
// // // //       // --------------------------------------------------------

// // // //       const newUser = {
// // // //         name: name.trim(),
// // // //         email: email.trim(),
// // // //         password: password,

// // // //         /*
// // // //           No Admin/User selector exists anymore.

// // // //           Every account created from Signup is a normal user.
// // // //         */
// // // //         role: "user",
// // // //       };

// // // //       await axios.post("http://localhost:3000/users", newUser);

// // // //       toast.success("Account created successfully");

// // // //       navigate("/login");
// // // //     } catch (error) {
// // // //       console.error("Signup error:", error);

// // // //       toast.error("Unable to create account");
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div
// // // //       className="
// // // //         min-h-screen
// // // //         flex
// // // //         items-center
// // // //         justify-center
// // // //         px-4
// // // //         py-7
// // // //         bg-[#EEF3FF]
// // // //         dark:bg-[#111827]
// // // //         transition-colors
// // // //         duration-300
// // // //       "
// // // //     >
// // // //       {/* ======================================================
// // // //           SIGNUP CARD
// // // //       ======================================================= */}

// // // //       <div
// // // //         className="
// // // //           w-full
// // // //           max-w-lg
// // // //           bg-white
// // // //           dark:bg-[#172033]
// // // //           rounded-2xl
// // // //           border-2
// // // //           border-[#D6E3FF]
// // // //           dark:border-[#33476b]
// // // //           shadow-[0_12px_35px_rgba(86,110,180,0.16)]
// // // //           p-6
// // // //           sm:p-7
// // // //         "
// // // //       >
// // // //         {/* ====================================================
// // // //             HEADER
// // // //         ===================================================== */}

// // // //         <div className="text-center mb-5">
// // // //           <div
// // // //             className="
// // // //               w-11
// // // //               h-11
// // // //               mx-auto
// // // //               mb-2
// // // //               rounded-full
// // // //               bg-[#EEF4FF]
// // // //               dark:bg-[#1d2b43]
// // // //               border
// // // //               border-[#D6E3FF]
// // // //               dark:border-[#3B5B92]
// // // //               flex
// // // //               items-center
// // // //               justify-center
// // // //             "
// // // //           >
// // // //             <FaUserPlus className="text-blue-600 text-base" />
// // // //           </div>

// // // //           <h1
// // // //             className="
// // // //               text-2xl
// // // //               font-bold
// // // //               text-[#172033]
// // // //               dark:text-white
// // // //             "
// // // //           >
// // // //             Create Account
// // // //           </h1>

// // // //           <p
// // // //             className="
// // // //               text-xs
// // // //               text-gray-500
// // // //               dark:text-gray-400
// // // //               mt-1
// // // //             "
// // // //           >
// // // //             Create your account and start exploring.
// // // //           </p>
// // // //         </div>

// // // //         {/* ====================================================
// // // //             FORM
// // // //         ===================================================== */}

// // // //         <form onSubmit={handleSignup} className="space-y-3" noValidate>
// // // //           {/* ==================================================
// // // //               NAME
// // // //           =================================================== */}

// // // //           <div>
// // // //             <label
// // // //               className="
// // // //                 block
// // // //                 text-sm
// // // //                 font-semibold
// // // //                 text-[#263653]
// // // //                 dark:text-gray-200
// // // //                 mb-1.5
// // // //               "
// // // //             >
// // // //               Name
// // // //             </label>

// // // //             <input
// // // //               type="text"
// // // //               value={name}
// // // //               onChange={(e) => {
// // // //                 setName(e.target.value);
// // // //               }}
// // // //               placeholder="Enter your name"
// // // //               className={`
// // // //                 w-full
// // // //                 h-10.5
// // // //                 px-4
// // // //                 rounded-xl
// // // //                 border-2
// // // //                 bg-[#FAFCFF]
// // // //                 dark:bg-[#111827]
// // // //                 text-[#172033]
// // // //                 dark:text-white
// // // //                 text-sm
// // // //                 placeholder-gray-400
// // // //                 outline-none
// // // //                 transition
// // // //                 ${
// // // //                   submitAttempted && name && !isNameValid
// // // //                     ? "border-red-500 focus:border-red-500"
// // // //                     : "border-[#DCE6F8] dark:border-[#3B5B92] focus:border-blue-500"
// // // //                 }
// // // //               `}
// // // //             />

// // // //             {submitAttempted && name && !isNameValid && (
// // // //               <p className="mt-1.5 text-xs font-semibold text-red-600">
// // // //                 Name should contain letters only
// // // //               </p>
// // // //             )}
// // // //           </div>

// // // //           {/* ==================================================
// // // //               EMAIL
// // // //           =================================================== */}

// // // //           <div>
// // // //             <label
// // // //               className="
// // // //                 block
// // // //                 text-sm
// // // //                 font-semibold
// // // //                 text-[#263653]
// // // //                 dark:text-gray-200
// // // //                 mb-1.5
// // // //               "
// // // //             >
// // // //               Email
// // // //             </label>

// // // //             <input
// // // //               type="email"
// // // //               value={email}
// // // //               onChange={(e) => {
// // // //                 setEmail(e.target.value);
// // // //               }}
// // // //               placeholder="Enter your email"
// // // //               className="
// // // //                 w-full
// // // //                 h-10.5
// // // //                 px-4
// // // //                 rounded-xl
// // // //                 border-2
// // // //                 border-[#DCE6F8]
// // // //                 dark:border-[#3B5B92]
// // // //                 bg-[#FAFCFF]
// // // //                 dark:bg-[#111827]
// // // //                 text-[#172033]
// // // //                 dark:text-white
// // // //                 text-sm
// // // //                 placeholder-gray-400
// // // //                 outline-none
// // // //                 focus:border-blue-500
// // // //                 focus:bg-white
// // // //                 dark:focus:bg-[#172033]
// // // //                 focus:ring-2
// // // //                 focus:ring-blue-100
// // // //                 transition
// // // //               "
// // // //             />
// // // //           </div>

// // // //           {/* ==================================================
// // // //               PASSWORD
// // // //           =================================================== */}

// // // //           <div>
// // // //             <label
// // // //               className="
// // // //                 block
// // // //                 text-sm
// // // //                 font-semibold
// // // //                 text-[#263653]
// // // //                 dark:text-gray-200
// // // //                 mb-1.5
// // // //               "
// // // //             >
// // // //               Password
// // // //             </label>

// // // //             <div className="relative">
// // // //               <input
// // // //                 type={showPassword ? "text" : "password"}
// // // //                 value={password}
// // // //                 onChange={(e) => {
// // // //                   setPassword(e.target.value);
// // // //                 }}
// // // //                 placeholder="Create your password"
// // // //                 className={`
// // // //                   w-full
// // // //                   h-10.5
// // // //                   px-4
// // // //                   pr-11
// // // //                   rounded-xl
// // // //                   border-2
// // // //                   bg-[#FAFCFF]
// // // //                   dark:bg-[#111827]
// // // //                   text-[#172033]
// // // //                   dark:text-white
// // // //                   text-sm
// // // //                   placeholder-gray-400
// // // //                   outline-none
// // // //                   transition
// // // //                   ${
// // // //                     submitAttempted && password && !isPasswordValid
// // // //                       ? "border-red-500 focus:border-red-500"
// // // //                       : "border-[#DCE6F8] dark:border-[#3B5B92] focus:border-blue-500"
// // // //                   }
// // // //                 `}
// // // //               />

// // // //               <button
// // // //                 type="button"
// // // //                 onClick={() => setShowPassword(!showPassword)}
// // // //                 className="
// // // //                   absolute
// // // //                   right-3.5
// // // //                   top-1/2
// // // //                   -translate-y-1/2
// // // //                   text-gray-400
// // // //                   hover:text-blue-600
// // // //                   transition
// // // //                 "
// // // //               >
// // // //                 {showPassword ? <FaEyeSlash /> : <FaEye />}
// // // //               </button>
// // // //             </div>

// // // //             {/* ==================================================
// // // //                 PASSWORD INSTRUCTION
// // // //                 ALWAYS VISIBLE
// // // //             =================================================== */}

// // // //             <p
// // // //               className="
// // // //                 text-xs
// // // //                 text-gray-500
// // // //                 dark:text-gray-400
// // // //                 mt-2
// // // //                 leading-5
// // // //               "
// // // //             >
// // // //               <strong>Password must contain:</strong> min 8 char, starting with
// // // //               an uppercase letter, including 1 special character and digits.
// // // //               <br />
// // // //               <strong>Example:</strong> Abc@1234
// // // //             </p>

// // // //             {/* ==================================================
// // // //                 PASSWORD ERROR

// // // //                 ONLY AFTER USER CLICKS CREATE ACCOUNT
// // // //                 AND UPDATES IN REAL TIME
// // // //             =================================================== */}

// // // //             {submitAttempted && password && !isPasswordValid && (
// // // //               <p className="mt-2 text-xs font-semibold text-red-600">
// // // //                 Password format mismatch
// // // //               </p>
// // // //             )}

// // // //             {/* OPTIONAL SUCCESS INDICATOR */}

// // // //             {submitAttempted && password && isPasswordValid && (
// // // //               <p className="mt-2 text-xs font-semibold text-green-600 flex items-center gap-1">
// // // //                 <FaCheck />
// // // //                 Password format is valid
// // // //               </p>
// // // //             )}
// // // //           </div>

// // // //           {/* ==================================================
// // // //               CONFIRM PASSWORD
// // // //           =================================================== */}

// // // //           <div>
// // // //             <label
// // // //               className="
// // // //                 block
// // // //                 text-sm
// // // //                 font-semibold
// // // //                 text-[#263653]
// // // //                 dark:text-gray-200
// // // //                 mb-1.5
// // // //               "
// // // //             >
// // // //               Confirm Password
// // // //             </label>

// // // //             <div className="relative">
// // // //               <input
// // // //                 type={showConfirmPassword ? "text" : "password"}
// // // //                 value={confirmPassword}
// // // //                 onChange={(e) => {
// // // //                   setConfirmPassword(e.target.value);
// // // //                 }}
// // // //                 placeholder="Confirm your password"
// // // //                 className={`
// // // //                   w-full
// // // //                   h-10.5
// // // //                   px-4
// // // //                   pr-11
// // // //                   rounded-xl
// // // //                   border-2
// // // //                   bg-[#FAFCFF]
// // // //                   dark:bg-[#111827]
// // // //                   text-[#172033]
// // // //                   dark:text-white
// // // //                   text-sm
// // // //                   placeholder-gray-400
// // // //                   outline-none
// // // //                   transition
// // // //                   ${
// // // //                     submitAttempted && passwordsDoNotMatch
// // // //                       ? "border-red-500 focus:border-red-500"
// // // //                       : submitAttempted && passwordsMatch
// // // //                         ? "border-green-500 focus:border-green-500"
// // // //                         : "border-[#DCE6F8] dark:border-[#3B5B92] focus:border-blue-500"
// // // //                   }
// // // //                 `}
// // // //               />

// // // //               <button
// // // //                 type="button"
// // // //                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
// // // //                 className="
// // // //                   absolute
// // // //                   right-3.5
// // // //                   top-1/2
// // // //                   -translate-y-1/2
// // // //                   text-gray-400
// // // //                   hover:text-blue-600
// // // //                   transition
// // // //                 "
// // // //               >
// // // //                 {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
// // // //               </button>
// // // //             </div>

// // // //             {/* ==================================================
// // // //                 PASSWORD MISMATCH ERROR

// // // //                 ONLY AFTER CREATE ACCOUNT
// // // //                 THEN UPDATES IN REAL TIME
// // // //             =================================================== */}

// // // //             {submitAttempted && passwordsDoNotMatch && (
// // // //               <p className="mt-2 text-xs font-semibold text-red-600">
// // // //                 Passwords do not match
// // // //               </p>
// // // //             )}

// // // //             {/* MATCH SUCCESS */}

// // // //             {submitAttempted && passwordsMatch && (
// // // //               <p className="mt-2 text-xs font-semibold text-green-600 flex items-center gap-1">
// // // //                 <FaCheck />
// // // //                 Passwords match
// // // //               </p>
// // // //             )}
// // // //           </div>

// // // //           {/* ==================================================
// // // //               CREATE ACCOUNT BUTTON
// // // //           =================================================== */}

// // // //           <button
// // // //             type="submit"
// // // //             className="
// // // //               w-full
// // // //               h-11
// // // //               rounded-xl
// // // //               bg-blue-600
// // // //               text-white
// // // //               text-sm
// // // //               font-semibold
// // // //               shadow-md
// // // //               shadow-blue-200
// // // //               hover:bg-blue-700
// // // //               hover:shadow-lg
// // // //               transition
// // // //             "
// // // //           >
// // // //             Create Account
// // // //           </button>
// // // //         </form>

// // // //         {/* ====================================================
// // // //             LOGIN LINK
// // // //         ===================================================== */}

// // // //         <div
// // // //           className="
// // // //             mt-3
// // // //             pt-3
// // // //             border-t
// // // //             border-[#E4EBF8]
// // // //             dark:border-[#33476b]
// // // //             text-center
// // // //           "
// // // //         >
// // // //           <p
// // // //             className="
// // // //               text-xs
// // // //               text-[#52627A]
// // // //               dark:text-gray-400
// // // //             "
// // // //           >
// // // //             Already have an account?{" "}
// // // //             <Link
// // // //               to="/login"
// // // //               className="
// // // //                 font-semibold
// // // //                 text-blue-600
// // // //                 hover:text-blue-700
// // // //                 hover:underline
// // // //               "
// // // //             >
// // // //               Login
// // // //             </Link>
// // // //           </p>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default SignUp;

// // // import React, { useState } from "react";
// // // import axios from "axios";
// // // import toast from "react-hot-toast";
// // // import { Link, useNavigate } from "react-router-dom";
// // // import {
// // //   FaEye,
// // //   FaEyeSlash,
// // //   FaUserPlus,
// // //   FaCheck,
// // //   FaCircle,
// // // } from "react-icons/fa";

// // // const SignUp = () => {
// // //   const navigate = useNavigate();

// // //   const [name, setName] = useState("");
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [confirmPassword, setConfirmPassword] = useState("");

// // //   const [showPassword, setShowPassword] = useState(false);
// // //   const [showConfirmPassword, setShowConfirmPassword] =
// // //     useState(false);

// // //   // Validation starts only after Create Account is clicked
// // //   const [submitted, setSubmitted] = useState(false);

// // //   // ============================================================
// // //   // PASSWORD RULES
// // //   // ============================================================

// // //   const passwordRules = {
// // //     length: password.length >= 8,
// // //     uppercase: /^[A-Z]/.test(password),
// // //     special: /[^A-Za-z0-9]/.test(password),
// // //     digit: /\d/.test(password),
// // //   };

// // //   const passwordValid =
// // //     passwordRules.length &&
// // //     passwordRules.uppercase &&
// // //     passwordRules.special &&
// // //     passwordRules.digit;

// // //   // ============================================================
// // //   // NAME VALIDATION
// // //   // ============================================================

// // //   const nameValid =
// // //     /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(name.trim());

// // //   // ============================================================
// // //   // CONFIRM PASSWORD
// // //   // ============================================================

// // //   const confirmFilled = confirmPassword.length > 0;

// // //   const passwordsMatch =
// // //     password.length > 0 &&
// // //     confirmPassword.length > 0 &&
// // //     password === confirmPassword;

// // //   const passwordsMismatch =
// // //     confirmPassword.length > 0 &&
// // //     password !== confirmPassword;

// // //   // ============================================================
// // //   // SUBMIT
// // //   // ============================================================

// // //   const handleSignup = async (e) => {
// // //     e.preventDefault();

// // //     setSubmitted(true);

// // //     // ----------------------------------------------------------
// // //     // 1. BASIC FIELDS
// // //     // ----------------------------------------------------------

// // //     if (!name.trim() || !email.trim()) {
// // //       toast.error("Please fill all fields");
// // //       return;
// // //     }

// // //     // ----------------------------------------------------------
// // //     // 2. NAME
// // //     // ----------------------------------------------------------

// // //     if (!nameValid) {
// // //       return;
// // //     }

// // //     // ----------------------------------------------------------
// // //     // 3. PASSWORD
// // //     //
// // //     // IMPORTANT:
// // //     // If password is wrong, STOP HERE.
// // //     // Confirm-password error will NOT appear at the same time.
// // //     // ----------------------------------------------------------

// // //     if (!password) {
// // //       return;
// // //     }

// // //     if (!passwordValid) {
// // //       return;
// // //     }

// // //     // ----------------------------------------------------------
// // //     // 4. CONFIRM PASSWORD
// // //     // ----------------------------------------------------------

// // //     if (!confirmPassword) {
// // //       return;
// // //     }

// // //     if (password !== confirmPassword) {
// // //       return;
// // //     }

// // //     // ----------------------------------------------------------
// // //     // 5. CHECK EMAIL
// // //     // ----------------------------------------------------------

// // //     try {
// // //       const existingUser = await axios.get(
// // //         `http://localhost:3000/users?email=${encodeURIComponent(
// // //           email.trim(),
// // //         )}`,
// // //       );

// // //       if (existingUser.data.length > 0) {
// // //         toast.error("Email already registered");
// // //         return;
// // //       }

// // //       // --------------------------------------------------------
// // //       // 6. CREATE USER
// // //       // --------------------------------------------------------

// // //       const newUser = {
// // //         name: name.trim(),
// // //         email: email.trim(),
// // //         password: password,
// // //         role: "user",
// // //       };

// // //       await axios.post(
// // //         "http://localhost:3000/users",
// // //         newUser,
// // //       );

// // //       toast.success("Account created successfully");

// // //       navigate("/login");
// // //     } catch (error) {
// // //       console.error("Signup error:", error);
// // //       toast.error("Unable to create account");
// // //     }
// // //   };

// // //   // ============================================================
// // //   // PASSWORD RULE COMPONENT
// // //   // ============================================================

// // //   const PasswordRule = ({ valid, children }) => {
// // //     return (
// // //       <div
// // //         className={`flex items-center gap-2 text-xs ${
// // //           valid
// // //             ? "text-green-600"
// // //             : "text-gray-500 dark:text-gray-400"
// // //         }`}
// // //       >
// // //         {valid ? (
// // //           <FaCheck className="text-[10px]" />
// // //         ) : (
// // //           <FaCircle className="text-[5px]" />
// // //         )}

// // //         <span>{children}</span>
// // //       </div>
// // //     );
// // //   };

// // //   return (
// // //     <div
// // //       className="
// // //         min-h-screen
// // //         flex
// // //         items-center
// // //         justify-center
// // //         px-4
// // //         py-7
// // //         bg-[#EEF3FF]
// // //         dark:bg-[#111827]
// // //       "
// // //     >
// // //       {/* ======================================================
// // //           CARD
// // //       ======================================================= */}

// // //       <div
// // //         className="
// // //           w-full
// // //           max-w-lg
// // //           bg-white
// // //           dark:bg-[#172033]
// // //           rounded-2xl
// // //           border-2
// // //           border-[#D6E3FF]
// // //           dark:border-[#33476b]
// // //           shadow-[0_12px_35px_rgba(86,110,180,0.16)]
// // //           p-6
// // //           sm:p-7
// // //         "
// // //       >
// // //         {/* ====================================================
// // //             HEADER
// // //         ===================================================== */}

// // //         <div className="text-center mb-6">
// // //           <div
// // //             className="
// // //               w-11
// // //               h-11
// // //               mx-auto
// // //               mb-2
// // //               rounded-full
// // //               bg-[#EEF4FF]
// // //               dark:bg-[#1d2b43]
// // //               border
// // //               border-[#D6E3FF]
// // //               dark:border-[#3B5B92]
// // //               flex
// // //               items-center
// // //               justify-center
// // //             "
// // //           >
// // //             <FaUserPlus className="text-blue-600" />
// // //           </div>

// // //           <h1
// // //             className="
// // //               text-2xl
// // //               font-bold
// // //               text-[#172033]
// // //               dark:text-white
// // //             "
// // //           >
// // //             Create Account
// // //           </h1>

// // //           <p className="text-xs text-gray-500 mt-1">
// // //             Create your account and start exploring.
// // //           </p>
// // //         </div>

// // //         {/* ====================================================
// // //             FORM
// // //         ===================================================== */}

// // //         <form
// // //           onSubmit={handleSignup}
// // //           className="space-y-4"
// // //           noValidate
// // //         >
// // //           {/* ==================================================
// // //               NAME
// // //           =================================================== */}

// // //           <div>
// // //             <label
// // //               className="
// // //                 block
// // //                 text-sm
// // //                 font-semibold
// // //                 text-[#263653]
// // //                 dark:text-gray-200
// // //                 mb-1.5
// // //               "
// // //             >
// // //               Name
// // //             </label>

// // //             <input
// // //               type="text"
// // //               value={name}
// // //               onChange={(e) => setName(e.target.value)}
// // //               placeholder="Enter your name"
// // //               className={`
// // //                 w-full
// // //                 h-11
// // //                 px-4
// // //                 rounded-xl
// // //                 border-2
// // //                 bg-[#FAFCFF]
// // //                 dark:bg-[#111827]
// // //                 text-[#172033]
// // //                 dark:text-white
// // //                 text-sm
// // //                 outline-none
// // //                 transition
// // //                 ${
// // //                   submitted && name && !nameValid
// // //                     ? "border-red-500"
// // //                     : "border-[#DCE6F8] dark:border-[#3B5B92]"
// // //                 }
// // //                 focus:border-blue-500
// // //               `}
// // //             />

// // //             {submitted && name && !nameValid && (
// // //               <p className="mt-1.5 text-xs text-red-600 font-semibold">
// // //                 Please enter a valid name.
// // //               </p>
// // //             )}
// // //           </div>

// // //           {/* ==================================================
// // //               EMAIL
// // //           =================================================== */}

// // //           <div>
// // //             <label
// // //               className="
// // //                 block
// // //                 text-sm
// // //                 font-semibold
// // //                 text-[#263653]
// // //                 dark:text-gray-200
// // //                 mb-1.5
// // //               "
// // //             >
// // //               Email
// // //             </label>

// // //             <input
// // //               type="email"
// // //               value={email}
// // //               onChange={(e) => setEmail(e.target.value)}
// // //               placeholder="Enter your email"
// // //               className="
// // //                 w-full
// // //                 h-11
// // //                 px-4
// // //                 rounded-xl
// // //                 border-2
// // //                 border-[#DCE6F8]
// // //                 dark:border-[#3B5B92]
// // //                 bg-[#FAFCFF]
// // //                 dark:bg-[#111827]
// // //                 text-[#172033]
// // //                 dark:text-white
// // //                 text-sm
// // //                 outline-none
// // //                 focus:border-blue-500
// // //                 transition
// // //               "
// // //             />
// // //           </div>

// // //           {/* ==================================================
// // //               PASSWORD
// // //           =================================================== */}

// // //           <div>
// // //             <label
// // //               className="
// // //                 block
// // //                 text-sm
// // //                 font-semibold
// // //                 text-[#263653]
// // //                 dark:text-gray-200
// // //                 mb-1.5
// // //               "
// // //             >
// // //               Password
// // //             </label>

// // //             <div className="relative">
// // //               <input
// // //                 type={showPassword ? "text" : "password"}
// // //                 value={password}
// // //                 onChange={(e) => setPassword(e.target.value)}
// // //                 placeholder="Create your password"
// // //                 className={`
// // //                   w-full
// // //                   h-11
// // //                   px-4
// // //                   pr-11
// // //                   rounded-xl
// // //                   border-2
// // //                   bg-[#FAFCFF]
// // //                   dark:bg-[#111827]
// // //                   text-[#172033]
// // //                   dark:text-white
// // //                   text-sm
// // //                   outline-none
// // //                   transition
// // //                   ${
// // //                     submitted &&
// // //                     password &&
// // //                     !passwordValid
// // //                       ? "border-red-500"
// // //                       : "border-[#DCE6F8] dark:border-[#3B5B92]"
// // //                   }
// // //                   focus:border-blue-500
// // //                 `}
// // //               />

// // //               <button
// // //                 type="button"
// // //                 onClick={() =>
// // //                   setShowPassword(!showPassword)
// // //                 }
// // //                 className="
// // //                   absolute
// // //                   right-3.5
// // //                   top-1/2
// // //                   -translate-y-1/2
// // //                   text-gray-400
// // //                   hover:text-blue-600
// // //                 "
// // //               >
// // //                 {showPassword ? (
// // //                   <FaEyeSlash />
// // //                 ) : (
// // //                   <FaEye />
// // //                 )}
// // //               </button>
// // //             </div>

// // //             {/* =================================================
// // //                 PASSWORD REQUIREMENTS
// // //             ================================================== */}

// // //             <div
// // //               className="
// // //                 mt-3
// // //                 rounded-xl
// // //                 border
// // //                 border-[#E1E8F5]
// // //                 dark:border-[#33476b]
// // //                 bg-[#F8FAFF]
// // //                 dark:bg-[#111827]
// // //                 p-3
// // //               "
// // //             >
// // //               <p
// // //                 className="
// // //                   text-xs
// // //                   font-semibold
// // //                   text-[#263653]
// // //                   dark:text-gray-200
// // //                   mb-2
// // //                 "
// // //               >
// // //                 Password must contain:
// // //               </p>

// // //               <div className="space-y-1.5">
// // //                 <PasswordRule valid={passwordRules.length}>
// // //                   At least 8 characters
// // //                 </PasswordRule>

// // //                 <PasswordRule
// // //                   valid={passwordRules.uppercase}
// // //                 >
// // //                   Start with an uppercase letter
// // //                 </PasswordRule>

// // //                 <PasswordRule
// // //                   valid={passwordRules.special}
// // //                 >
// // //                   At least 1 special character
// // //                 </PasswordRule>

// // //                 <PasswordRule valid={passwordRules.digit}>
// // //                   At least 1 digit
// // //                 </PasswordRule>
// // //               </div>

// // //               <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
// // //                 Example: <strong>Abc@1234</strong>
// // //               </p>
// // //             </div>

// // //             {/* =================================================
// // //                 PASSWORD ERROR

// // //                 ONLY PASSWORD ERROR HERE
// // //             ================================================== */}

// // //             {submitted &&
// // //               password &&
// // //               !passwordValid && (
// // //                 <p className="mt-2 text-xs font-semibold text-red-600">
// // //                   Password format mismatch
// // //                 </p>
// // //               )}
// // //           </div>

// // //           {/* ==================================================
// // //               CONFIRM PASSWORD
// // //           =================================================== */}

// // //           <div>
// // //             <label
// // //               className="
// // //                 block
// // //                 text-sm
// // //                 font-semibold
// // //                 text-[#263653]
// // //                 dark:text-gray-200
// // //                 mb-1.5
// // //               "
// // //             >
// // //               Confirm Password
// // //             </label>

// // //             <div className="relative">
// // //               <input
// // //                 type={
// // //                   showConfirmPassword
// // //                     ? "text"
// // //                     : "password"
// // //                 }
// // //                 value={confirmPassword}
// // //                 onChange={(e) =>
// // //                   setConfirmPassword(e.target.value)
// // //                 }
// // //                 placeholder="Confirm your password"
// // //                 className={`
// // //                   w-full
// // //                   h-11
// // //                   px-4
// // //                   pr-11
// // //                   rounded-xl
// // //                   border-2
// // //                   bg-[#FAFCFF]
// // //                   dark:bg-[#111827]
// // //                   text-[#172033]
// // //                   dark:text-white
// // //                   text-sm
// // //                   outline-none
// // //                   transition
// // //                   ${
// // //                     submitted &&
// // //                     confirmFilled &&
// // //                     passwordsMismatch
// // //                       ? "border-red-500"
// // //                       : submitted &&
// // //                           passwordsMatch
// // //                         ? "border-green-500"
// // //                         : "border-[#DCE6F8] dark:border-[#3B5B92]"
// // //                   }
// // //                   focus:border-blue-500
// // //                 `}
// // //               />

// // //               <button
// // //                 type="button"
// // //                 onClick={() =>
// // //                   setShowConfirmPassword(
// // //                     !showConfirmPassword,
// // //                   )
// // //                 }
// // //                 className="
// // //                   absolute
// // //                   right-3.5
// // //                   top-1/2
// // //                   -translate-y-1/2
// // //                   text-gray-400
// // //                   hover:text-blue-600
// // //                 "
// // //               >
// // //                 {showConfirmPassword ? (
// // //                   <FaEyeSlash />
// // //                 ) : (
// // //                   <FaEye />
// // //                 )}
// // //               </button>
// // //             </div>

// // //             {/* =================================================
// // //                 CONFIRM PASSWORD ERROR
// // //             ================================================== */}

// // //             {submitted &&
// // //               passwordValid &&
// // //               confirmFilled &&
// // //               passwordsMismatch && (
// // //                 <p className="mt-2 text-xs font-semibold text-red-600">
// // //                   Passwords do not match
// // //                 </p>
// // //               )}

// // //             {/* SUCCESS */}

// // //             {submitted &&
// // //               passwordValid &&
// // //               passwordsMatch && (
// // //                 <p className="mt-2 text-xs font-semibold text-green-600 flex items-center gap-1">
// // //                   <FaCheck />
// // //                   Passwords match
// // //                 </p>
// // //               )}
// // //           </div>

// // //           {/* ==================================================
// // //               CREATE ACCOUNT
// // //           =================================================== */}

// // //           <button
// // //             type="submit"
// // //             className="
// // //               w-full
// // //               h-11
// // //               rounded-xl
// // //               bg-blue-600
// // //               text-white
// // //               text-sm
// // //               font-semibold
// // //               shadow-md
// // //               shadow-blue-200
// // //               hover:bg-blue-700
// // //               hover:shadow-lg
// // //               transition
// // //             "
// // //           >
// // //             Create Account
// // //           </button>
// // //         </form>

// // //         {/* ====================================================
// // //             LOGIN LINK
// // //         ===================================================== */}

// // //         <div
// // //           className="
// // //             mt-4
// // //             pt-4
// // //             border-t
// // //             border-[#E4EBF8]
// // //             dark:border-[#33476b]
// // //             text-center
// // //           "
// // //         >
// // //           <p className="text-xs text-[#52627A] dark:text-gray-400">
// // //             Already have an account?{" "}
// // //             <Link
// // //               to="/login"
// // //               className="
// // //                 font-semibold
// // //                 text-blue-600
// // //                 hover:text-blue-700
// // //                 hover:underline
// // //               "
// // //             >
// // //               Login
// // //             </Link>
// // //           </p>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default SignUp;
// // import React, { useState } from "react";
// // import axios from "axios";
// // import toast from "react-hot-toast";
// // import { Link, useNavigate } from "react-router-dom";
// // import {
// //   FaEye,
// //   FaEyeSlash,
// //   FaUserPlus,
// //   FaCheck,
// //   FaCircle,
// // } from "react-icons/fa";

// // const SignUp = () => {
// //   const navigate = useNavigate();

// //   const [name, setName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [confirmPassword, setConfirmPassword] = useState("");

// //   const [showPassword, setShowPassword] = useState(false);
// //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

// //   // Validation starts after Create Account is clicked
// //   const [submitted, setSubmitted] = useState(false);

// //   // ============================================================
// //   // PASSWORD RULES
// //   // ============================================================

// //   const passwordRules = {
// //     length: password.length >= 8,
// //     uppercase: /^[A-Z]/.test(password),
// //     special: /[^A-Za-z0-9]/.test(password),
// //     digit: /\d/.test(password),
// //   };

// //   const passwordValid =
// //     passwordRules.length &&
// //     passwordRules.uppercase &&
// //     passwordRules.special &&
// //     passwordRules.digit;

// //   // ============================================================
// //   // NAME VALIDATION
// //   // ============================================================

// //   const nameValid = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(name.trim());

// //   // ============================================================
// //   // CONFIRM PASSWORD
// //   // ============================================================

// //   const confirmFilled = confirmPassword.length > 0;

// //   const passwordsMatch =
// //     password.length > 0 &&
// //     confirmPassword.length > 0 &&
// //     password === confirmPassword;

// //   const passwordsMismatch =
// //     confirmPassword.length > 0 && password !== confirmPassword;

// //   // ============================================================
// //   // SIGNUP
// //   // ============================================================

// //   const handleSignup = async (e) => {
// //     e.preventDefault();

// //     // Start validation display
// //     setSubmitted(true);

// //     // ----------------------------------------------------------
// //     // BASIC FIELDS
// //     // ----------------------------------------------------------

// //     if (!name.trim() || !email.trim() || !password || !confirmPassword) {
// //       toast.error("Please fill all fields");
// //       return;
// //     }

// //     // ----------------------------------------------------------
// //     // NAME
// //     // ----------------------------------------------------------

// //     if (!nameValid) {
// //       return;
// //     }

// //     // ----------------------------------------------------------
// //     // PASSWORD
// //     // ----------------------------------------------------------

// //     if (!passwordValid) {
// //       return;
// //     }

// //     // ----------------------------------------------------------
// //     // CONFIRM PASSWORD
// //     // ----------------------------------------------------------

// //     if (password !== confirmPassword) {
// //       return;
// //     }

// //     // ----------------------------------------------------------
// //     // CHECK EXISTING EMAIL
// //     // ----------------------------------------------------------

// //     try {
// //       const existingUser = await axios.get(
// //         `http://localhost:3000/users?email=${encodeURIComponent(email.trim())}`,
// //       );

// //       if (existingUser.data.length > 0) {
// //         toast.error("Email already registered");
// //         return;
// //       }

// //       // --------------------------------------------------------
// //       // CREATE USER
// //       // --------------------------------------------------------

// //       const newUser = {
// //         name: name.trim(),
// //         email: email.trim(),
// //         password: password,
// //         role: "user",
// //       };

// //       await axios.post("http://localhost:3000/users", newUser);

// //       toast.success("Account created successfully");

// //       navigate("/login");
// //     } catch (error) {
// //       console.error("Signup error:", error);

// //       toast.error("Unable to create account");
// //     }
// //   };

// //   // ============================================================
// //   // PASSWORD RULE COMPONENT
// //   // ============================================================

// //   const PasswordRule = ({ valid, children }) => {
// //     return (
// //       <div
// //         className={`flex items-center gap-1.5 text-[11px] leading-4 ${
// //           valid ? "text-green-600" : "text-gray-500 dark:text-gray-400"
// //         }`}
// //       >
// //         {valid ? (
// //           <FaCheck className="text-[9px]" />
// //         ) : (
// //           <FaCircle className="text-[4px]" />
// //         )}

// //         <span>{children}</span>
// //       </div>
// //     );
// //   };

// //   return (
// //     <div
// //       className="
// //         min-h-screen
// //         flex
// //         items-center
// //         justify-center
// //         px-4
// //         py-2
// //         bg-[#EEF3FF]
// //         dark:bg-[#111827]
// //       "
// //     >
// //       {/* ======================================================
// //           SIGNUP CARD
// //       ======================================================= */}

// //       <div
// //         className="
// //           w-full
// //           max-w-lg
// //           bg-white
// //           dark:bg-[#172033]
// //           rounded-2xl
// //           border-2
// //           border-[#D6E3FF]
// //           dark:border-[#33476b]
// //           shadow-[0_12px_35px_rgba(86,110,180,0.16)]
// //           p-5
// //           sm:p-6
// //         "
// //       >
// //         {/* ====================================================
// //             HEADER
// //         ===================================================== */}

// //         <div className="text-center mb-3">
// //           <div
// //             className="
// //               w-10
// //               h-10
// //               mx-auto
// //               mb-1.5
// //               rounded-full
// //               bg-[#EEF4FF]
// //               dark:bg-[#1d2b43]
// //               border
// //               border-[#D6E3FF]
// //               dark:border-[#3B5B92]
// //               flex
// //               items-center
// //               justify-center
// //             "
// //           >
// //             <FaUserPlus className="text-blue-600 text-sm" />
// //           </div>

// //           <h1
// //             className="
// //               text-2xl
// //               font-bold
// //               text-[#172033]
// //               dark:text-white
// //             "
// //           >
// //             Create Account
// //           </h1>

// //           <p className="text-xs text-gray-500 mt-0.5">
// //             Create your account and start exploring.
// //           </p>
// //         </div>

// //         {/* ====================================================
// //             FORM
// //         ===================================================== */}

// //         <form onSubmit={handleSignup} className="space-y-2.5" noValidate>
// //           {/* ==================================================
// //               NAME
// //           =================================================== */}

// //           <div>
// //             <label
// //               className="
// //                 block
// //                 text-sm
// //                 font-semibold
// //                 text-[#263653]
// //                 dark:text-gray-200
// //                 mb-1
// //               "
// //             >
// //               Name
// //             </label>

// //             <input
// //               type="text"
// //               value={name}
// //               onChange={(e) => setName(e.target.value)}
// //               placeholder="Enter your name"
// //               className={`
// //                 w-full
// //                 h-10
// //                 px-4
// //                 rounded-xl
// //                 border-2
// //                 bg-[#FAFCFF]
// //                 dark:bg-[#111827]
// //                 text-[#172033]
// //                 dark:text-white
// //                 text-sm
// //                 outline-none
// //                 transition
// //                 ${
// //                   submitted && name && !nameValid
// //                     ? "border-red-500"
// //                     : "border-[#DCE6F8] dark:border-[#3B5B92]"
// //                 }
// //                 focus:border-blue-500
// //               `}
// //             />

// //             {submitted && name && !nameValid && (
// //               <p className="mt-1 text-[11px] text-red-600 font-semibold">
// //                 Please enter a valid name.
// //               </p>
// //             )}
// //           </div>

// //           {/* ==================================================
// //               EMAIL
// //           =================================================== */}

// //           <div>
// //             <label
// //               className="
// //                 block
// //                 text-sm
// //                 font-semibold
// //                 text-[#263653]
// //                 dark:text-gray-200
// //                 mb-1
// //               "
// //             >
// //               Email
// //             </label>

// //             <input
// //               type="email"
// //               value={email}
// //               onChange={(e) => setEmail(e.target.value)}
// //               placeholder="Enter your email"
// //               className="
// //                 w-full
// //                 h-10
// //                 px-4
// //                 rounded-xl
// //                 border-2
// //                 border-[#DCE6F8]
// //                 dark:border-[#3B5B92]
// //                 bg-[#FAFCFF]
// //                 dark:bg-[#111827]
// //                 text-[#172033]
// //                 dark:text-white
// //                 text-sm
// //                 outline-none
// //                 focus:border-blue-500
// //                 transition
// //               "
// //             />
// //           </div>

// //           {/* ==================================================
// //               PASSWORD
// //           =================================================== */}

// //           <div>
// //             <label
// //               className="
// //                 block
// //                 text-sm
// //                 font-semibold
// //                 text-[#263653]
// //                 dark:text-gray-200
// //                 mb-1
// //               "
// //             >
// //               Password
// //             </label>

// //             <div className="relative">
// //               <input
// //                 type={showPassword ? "text" : "password"}
// //                 value={password}
// //                 onChange={(e) => setPassword(e.target.value)}
// //                 placeholder="Create your password"
// //                 className={`
// //                   w-full
// //                   h-10
// //                   px-4
// //                   pr-11
// //                   rounded-xl
// //                   border-2
// //                   bg-[#FAFCFF]
// //                   dark:bg-[#111827]
// //                   text-[#172033]
// //                   dark:text-white
// //                   text-sm
// //                   outline-none
// //                   transition
// //                   ${
// //                     submitted && password && !passwordValid
// //                       ? "border-red-500"
// //                       : "border-[#DCE6F8] dark:border-[#3B5B92]"
// //                   }
// //                   focus:border-blue-500
// //                 `}
// //               />

// //               <button
// //                 type="button"
// //                 onClick={() => setShowPassword(!showPassword)}
// //                 className="
// //                   absolute
// //                   right-3.5
// //                   top-1/2
// //                   -translate-y-1/2
// //                   text-gray-400
// //                   hover:text-blue-600
// //                 "
// //               >
// //                 {showPassword ? <FaEyeSlash /> : <FaEye />}
// //               </button>
// //             </div>

// //             {/* PASSWORD REQUIREMENTS */}

// //             <div
// //               className="
// //                 mt-2
// //                 rounded-xl
// //                 border
// //                 border-[#E1E8F5]
// //                 dark:border-[#33476b]
// //                 bg-[#F8FAFF]
// //                 dark:bg-[#111827]
// //                 p-2.5
// //               "
// //             >
// //               <p
// //                 className="
// //                   text-[11px]
// //                   font-semibold
// //                   text-[#263653]
// //                   dark:text-gray-200
// //                   mb-1.5
// //                 "
// //               >
// //                 Password must contain:
// //               </p>

// //               <div className="space-y-1">
// //                 <PasswordRule valid={passwordRules.length}>
// //                   At least 8 characters
// //                 </PasswordRule>

// //                 <PasswordRule valid={passwordRules.uppercase}>
// //                   Start with an uppercase letter
// //                 </PasswordRule>

// //                 <PasswordRule valid={passwordRules.special}>
// //                   At least 1 special character
// //                 </PasswordRule>

// //                 <PasswordRule valid={passwordRules.digit}>
// //                   At least 1 digit
// //                 </PasswordRule>
// //               </div>

// //               <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1.5">
// //                 Example: <strong>Abc@1234</strong>
// //               </p>
// //             </div>

// //             {/* PASSWORD ERROR */}

// //             {submitted && password && !passwordValid && (
// //               <p className="mt-1 text-[11px] font-semibold text-red-600">
// //                 Password format mismatch
// //               </p>
// //             )}
// //           </div>

// //           {/* ==================================================
// //               CONFIRM PASSWORD
// //           =================================================== */}

// //           <div>
// //             <label
// //               className="
// //                 block
// //                 text-sm
// //                 font-semibold
// //                 text-[#263653]
// //                 dark:text-gray-200
// //                 mb-1
// //               "
// //             >
// //               Confirm Password
// //             </label>

// //             <div className="relative">
// //               <input
// //                 type={showConfirmPassword ? "text" : "password"}
// //                 value={confirmPassword}
// //                 onChange={(e) => setConfirmPassword(e.target.value)}
// //                 placeholder="Confirm your password"
// //                 className={`
// //                   w-full
// //                   h-10
// //                   px-4
// //                   pr-11
// //                   rounded-xl
// //                   border-2
// //                   bg-[#FAFCFF]
// //                   dark:bg-[#111827]
// //                   text-[#172033]
// //                   dark:text-white
// //                   text-sm
// //                   outline-none
// //                   transition
// //                   ${
// //                     submitted &&
// //                     passwordValid &&
// //                     confirmFilled &&
// //                     passwordsMismatch
// //                       ? "border-red-500"
// //                       : submitted && passwordsMatch
// //                         ? "border-green-500"
// //                         : "border-[#DCE6F8] dark:border-[#3B5B92]"
// //                   }
// //                   focus:border-blue-500
// //                 `}
// //               />

// //               <button
// //                 type="button"
// //                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
// //                 className="
// //                   absolute
// //                   right-3.5
// //                   top-1/2
// //                   -translate-y-1/2
// //                   text-gray-400
// //                   hover:text-blue-600
// //                 "
// //               >
// //                 {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
// //               </button>
// //             </div>

// //             {/* CONFIRM PASSWORD ERROR */}

// //             {submitted &&
// //               passwordValid &&
// //               confirmFilled &&
// //               passwordsMismatch && (
// //                 <p className="mt-1 text-[11px] font-semibold text-red-600">
// //                   Passwords do not match
// //                 </p>
// //               )}

// //             {/* MATCH SUCCESS */}

// //             {submitted && passwordValid && passwordsMatch && (
// //               <p className="mt-1 text-[11px] font-semibold text-green-600 flex items-center gap-1">
// //                 <FaCheck className="text-[9px]" />
// //                 Passwords match
// //               </p>
// //             )}
// //           </div>

// //           {/* ==================================================
// //               CREATE ACCOUNT
// //           =================================================== */}

// //           <button
// //             type="submit"
// //             className="
// //               w-full
// //               h-10.5
// //               rounded-xl
// //               bg-blue-600
// //               text-white
// //               text-sm
// //               font-semibold
// //               shadow-md
// //               shadow-blue-200
// //               hover:bg-blue-700
// //               hover:shadow-lg
// //               transition
// //             "
// //           >
// //             Create Account
// //           </button>
// //         </form>

// //         {/* ====================================================
// //             LOGIN LINK
// //         ===================================================== */}

// //         <div
// //           className="
// //             mt-2
// //             pt-2
// //             border-t
// //             border-[#E4EBF8]
// //             dark:border-[#33476b]
// //             text-center
// //           "
// //         >
// //           <p className="text-xs text-[#52627A] dark:text-gray-400">
// //             Already have an account?{" "}
// //             <Link
// //               to="/login"
// //               className="
// //                 font-semibold
// //                 text-blue-600
// //                 hover:text-blue-700
// //                 hover:underline
// //               "
// //             >
// //               Login
// //             </Link>
// //           </p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SignUp;

// import React, { useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   FaEye,
//   FaEyeSlash,
//   FaUserPlus,
//   FaCheck,
//   FaCircle,
// } from "react-icons/fa";

// const SignUp = () => {
//   const navigate = useNavigate();

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const [submitted, setSubmitted] = useState(false);

//   // ============================================================
//   // PASSWORD RULES
//   // ============================================================

//   const passwordRules = {
//     length: password.length >= 8,
//     uppercase: /^[A-Z]/.test(password),
//     special: /[^A-Za-z0-9]/.test(password),
//     digit: /\d/.test(password),
//   };

//   const passwordValid =
//     passwordRules.length &&
//     passwordRules.uppercase &&
//     passwordRules.special &&
//     passwordRules.digit;

//   // ============================================================
//   // NAME VALIDATION
//   // ============================================================

//   const nameValid = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(name.trim());

//   // ============================================================
//   // CONFIRM PASSWORD
//   // ============================================================

//   const confirmFilled = confirmPassword.length > 0;

//   const passwordsMatch =
//     password.length > 0 &&
//     confirmPassword.length > 0 &&
//     password === confirmPassword;

//   const passwordsMismatch =
//     confirmPassword.length > 0 && password !== confirmPassword;

//   // ============================================================
//   // SIGNUP
//   // ============================================================

//   const handleSignup = async (e) => {
//     e.preventDefault();

//     setSubmitted(true);

//     // BASIC FIELD VALIDATION
//     if (!name.trim() || !email.trim() || !password || !confirmPassword) {
//       toast.error("Please fill all fields");
//       return;
//     }

//     // NAME VALIDATION
//     if (!nameValid) {
//       return;
//     }

//     // PASSWORD VALIDATION
//     if (!passwordValid) {
//       return;
//     }

//     // CONFIRM PASSWORD
//     if (password !== confirmPassword) {
//       return;
//     }

//     try {
//       // CHECK EXISTING EMAIL
//       const existingUser = await axios.get(
//         `http://localhost:3000/users?email=${encodeURIComponent(email.trim())}`,
//       );

//       if (existingUser.data.length > 0) {
//         toast.error("Email already registered");
//         return;
//       }

//       // CREATE USER
//       const newUser = {
//         name: name.trim(),
//         email: email.trim(),
//         password: password,
//         role: "user",
//       };

//       await axios.post("http://localhost:3000/users", newUser);

//       toast.success("Account created successfully");

//       navigate("/login");
//     } catch (error) {
//       console.error("Signup error:", error);

//       toast.error("Unable to create account");
//     }
//   };

//   // ============================================================
//   // PASSWORD RULE COMPONENT
//   // ============================================================

//   const PasswordRule = ({ valid, children }) => {
//     return (
//       <div className={`signup-rule ${valid ? "valid" : ""}`}>
//         {valid ? (
//           <FaCheck className="signup-rule-icon" />
//         ) : (
//           <FaCircle className="signup-rule-icon" />
//         )}

//         <span>{children}</span>
//       </div>
//     );
//   };

//   return (
//     <div className="signup-page">
//       {/* ======================================================
//           SIGNUP CARD
//       ======================================================= */}

//       <div className="signup-card">
//         {/* ====================================================
//             HEADER
//         ===================================================== */}

//         <div className="signup-header">
//           <div className="signup-icon">
//             <FaUserPlus />
//           </div>

//           <h1 className="signup-title">Create Account</h1>

//           <p className="signup-subtitle">
//             Create your account and start exploring.
//           </p>
//         </div>

//         {/* ====================================================
//             FORM
//         ===================================================== */}

//         <form onSubmit={handleSignup} className="signup-form" noValidate>
//           {/* ==================================================
//               NAME
//           =================================================== */}

//           <div className="signup-field">
//             <label className="signup-label">Name</label>

//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="Enter your name"
//               className="signup-input"
//             />

//             {submitted && name && !nameValid && (
//               <p className="signup-error">Please enter a valid name.</p>
//             )}
//           </div>

//           {/* ==================================================
//               EMAIL
//           =================================================== */}

//           <div className="signup-field">
//             <label className="signup-label">Email</label>

//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your email"
//               className="signup-input"
//             />
//           </div>

//           {/* ==================================================
//               PASSWORD
//           =================================================== */}

//           <div className="signup-field">
//             <label className="signup-label">Password</label>

//             <div className="signup-input-wrap">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Create your password"
//                 className="signup-input password-input"
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="signup-eye"
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>

//             {/* PASSWORD REQUIREMENTS */}

//             <div className="signup-password-box">
//               <p className="signup-password-title">Password must contain:</p>

//               <div className="signup-password-rules">
//                 <PasswordRule valid={passwordRules.length}>
//                   At least 8 characters
//                 </PasswordRule>

//                 <PasswordRule valid={passwordRules.uppercase}>
//                   Start with an uppercase letter
//                 </PasswordRule>

//                 <PasswordRule valid={passwordRules.special}>
//                   At least 1 special character
//                 </PasswordRule>

//                 <PasswordRule valid={passwordRules.digit}>
//                   At least 1 digit
//                 </PasswordRule>
//               </div>

//               <p className="signup-example">
//                 Example: <strong>Abc@1234</strong>
//               </p>
//             </div>

//             {/* PASSWORD ERROR */}

//             {submitted && password && !passwordValid && (
//               <p className="signup-error">Password format mismatch</p>
//             )}
//           </div>

//           {/* ==================================================
//               CONFIRM PASSWORD
//           =================================================== */}

//           <div className="signup-field">
//             <label className="signup-label">Confirm Password</label>

//             <div className="signup-input-wrap">
//               <input
//                 type={showConfirmPassword ? "text" : "password"}
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//                 placeholder="Confirm your password"
//                 className="signup-input password-input"
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                 className="signup-eye"
//                 aria-label={
//                   showConfirmPassword
//                     ? "Hide confirm password"
//                     : "Show confirm password"
//                 }
//               >
//                 {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>

//             {/* PASSWORD MISMATCH */}

//             {submitted &&
//               passwordValid &&
//               confirmFilled &&
//               passwordsMismatch && (
//                 <p className="signup-error">Passwords do not match</p>
//               )}

//             {/* PASSWORD MATCH */}

//             {submitted && passwordValid && passwordsMatch && (
//               <p className="signup-success">
//                 <FaCheck />
//                 Passwords match
//               </p>
//             )}
//           </div>

//           {/* ==================================================
//               CREATE ACCOUNT
//           =================================================== */}

//           <button type="submit" className="signup-button">
//             Create Account
//           </button>
//         </form>

//         {/* ====================================================
//             LOGIN
//         ===================================================== */}

//         <div className="signup-login">
//           <p className="signup-login-text">
//             Already have an account?{" "}
//             <Link to="/login" className="signup-login-link">
//               Login
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignUp;

// import React, { useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   FaEye,
//   FaEyeSlash,
//   FaUserPlus,
//   FaCheck,
//   FaCircle,
//   FaMobileAlt,
// } from "react-icons/fa";

// const SignUp = () => {
//   const navigate = useNavigate();

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [otp, setOtp] = useState("");
//   const [otpStep, setOtpStep] = useState(false);
//   const [sendingOtp, setSendingOtp] = useState(false);
//   const [verifyingOtp, setVerifyingOtp] = useState(false);

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const [submitted, setSubmitted] = useState(false);

//   // ============================================================
//   // PASSWORD RULES
//   // ============================================================

//   const passwordRules = {
//     length: password.length >= 8,
//     uppercase: /^[A-Z]/.test(password),
//     special: /[^A-Za-z0-9]/.test(password),
//     digit: /\d/.test(password),
//   };

//   const passwordValid =
//     passwordRules.length &&
//     passwordRules.uppercase &&
//     passwordRules.special &&
//     passwordRules.digit;

//   // ============================================================
//   // NAME VALIDATION
//   // ============================================================

//   const nameValid = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(name.trim());

//   // ============================================================
//   // CONFIRM PASSWORD
//   // ============================================================

//   const confirmFilled = confirmPassword.length > 0;

//   const passwordsMatch =
//     password.length > 0 &&
//     confirmPassword.length > 0 &&
//     password === confirmPassword;

//   const passwordsMismatch =
//     confirmPassword.length > 0 && password !== confirmPassword;

//   // ============================================================
//   // PHONE VALIDATION
//   // ============================================================

//   const phoneValid = /^[6-9]\d{9}$/.test(phone);

//   // ============================================================
//   // SEND OTP
//   // ============================================================

//   const handleSendOtp = async () => {
//     setSubmitted(true);

//     if (
//       !name.trim() ||
//       !email.trim() ||
//       !phone ||
//       !password ||
//       !confirmPassword
//     ) {
//       toast.error("Please fill all fields");
//       return;
//     }

//     if (!nameValid) {
//       return;
//     }

//     if (!phoneValid) {
//       toast.error("Enter a valid 10-digit phone number");
//       return;
//     }

//     if (!passwordValid) {
//       return;
//     }

//     if (password !== confirmPassword) {
//       return;
//     }

//     try {
//       setSendingOtp(true);

//       // Check existing email
//       const existingEmail = await axios.get(
//         `http://localhost:3000/users?email=${encodeURIComponent(email.trim())}`,
//       );

//       if (existingEmail.data.length > 0) {
//         toast.error("Email already registered");
//         return;
//       }

//       // Check existing phone
//       const existingPhone = await axios.get(
//         `http://localhost:3000/users?phone=${encodeURIComponent(phone)}`,
//       );

//       if (existingPhone.data.length > 0) {
//         toast.error("Phone number already registered");
//         return;
//       }

//       // Send OTP
//       const response = await axios.post("http://localhost:5000/api/otp/send", {
//         phone,
//       });

//       if (response.data.success) {
//         setOtpStep(true);
//         toast.success("OTP sent to your phone");
//       } else {
//         toast.error(response.data.message || "Unable to send OTP");
//       }
//     } catch (error) {
//       console.error("Send OTP error:", error);

//       toast.error(error.response?.data?.message || "Unable to send OTP");
//     } finally {
//       setSendingOtp(false);
//     }
//   };

//   // ============================================================
//   // VERIFY OTP
//   // ============================================================

//   const handleVerifyOtp = async () => {
//     if (!otp) {
//       toast.error("Please enter OTP");
//       return;
//     }

//     if (!/^\d{6}$/.test(otp)) {
//       toast.error("OTP must contain 6 digits");
//       return;
//     }

//     try {
//       setVerifyingOtp(true);

//       const response = await axios.post(
//         "http://localhost:5000/api/otp/verify",
//         {
//           phone,
//           otp,
//         },
//       );

//       if (!response.data.success) {
//         toast.error(response.data.message || "Invalid OTP");
//         return;
//       }

//       // ========================================================
//       // CREATE USER AFTER PHONE VERIFICATION
//       // ========================================================

//       const newUser = {
//         name: name.trim(),
//         email: email.trim(),
//         phone: phone,
//         password: password,
//         role: "user",
//         phoneVerified: true,
//       };

//       await axios.post("http://localhost:3000/users", newUser);

//       toast.success("Account created successfully");

//       navigate("/login");
//     } catch (error) {
//       console.error("Verify OTP error:", error);

//       toast.error(error.response?.data?.message || "Invalid or expired OTP");
//     } finally {
//       setVerifyingOtp(false);
//     }
//   };

//   // ============================================================
//   // PASSWORD RULE COMPONENT
//   // ============================================================

//   const PasswordRule = ({ valid, children }) => {
//     return (
//       <div className={`signup-rule ${valid ? "valid" : ""}`}>
//         {valid ? (
//           <FaCheck className="signup-rule-icon" />
//         ) : (
//           <FaCircle className="signup-rule-icon" />
//         )}

//         <span>{children}</span>
//       </div>
//     );
//   };

//   // ============================================================
//   // OTP SCREEN
//   // ============================================================

//   if (otpStep) {
//     return (
//       <div className="signup-page">
//         <div className="signup-card">
//           <div className="signup-header">
//             <div className="signup-icon">
//               <FaMobileAlt />
//             </div>

//             <h1 className="signup-title">Verify Phone Number</h1>

//             <p className="signup-subtitle">
//               Enter the 6-digit OTP sent to
//               <br />
//               <strong>+91 {phone}</strong>
//             </p>
//           </div>

//           <div className="signup-form">
//             <div className="signup-field">
//               <label className="signup-label">Enter OTP</label>

//               <input
//                 type="text"
//                 value={otp}
//                 onChange={(e) =>
//                   setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
//                 }
//                 placeholder="Enter 6-digit OTP"
//                 className="signup-input"
//                 inputMode="numeric"
//                 maxLength={6}
//                 autoFocus
//               />
//             </div>

//             <button
//               type="button"
//               onClick={handleVerifyOtp}
//               className="signup-button"
//               disabled={verifyingOtp}
//             >
//               {verifyingOtp ? "Verifying..." : "Verify OTP"}
//             </button>

//             <button
//               type="button"
//               onClick={handleSendOtp}
//               className="signup-button"
//               disabled={sendingOtp}
//               style={{
//                 marginTop: "10px",
//                 background: "#6b7280",
//               }}
//             >
//               {sendingOtp ? "Sending..." : "Resend OTP"}
//             </button>

//             <button
//               type="button"
//               onClick={() => {
//                 setOtpStep(false);
//                 setOtp("");
//               }}
//               style={{
//                 width: "100%",
//                 marginTop: "10px",
//                 padding: "10px",
//                 background: "transparent",
//                 border: "none",
//                 cursor: "pointer",
//                 color: "#2563eb",
//                 fontWeight: "600",
//               }}
//             >
//               Change Phone Number
//             </button>
//           </div>

//           <div className="signup-login">
//             <p className="signup-login-text">
//               Already have an account?{" "}
//               <Link to="/login" className="signup-login-link">
//                 Login
//               </Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ============================================================
//   // NORMAL SIGNUP SCREEN
//   // ============================================================

//   return (
//     <div className="signup-page">
//       <div className="signup-card">
//         <div className="signup-header">
//           <div className="signup-icon">
//             <FaUserPlus />
//           </div>

//           <h1 className="signup-title">Create Account</h1>

//           <p className="signup-subtitle">
//             Create your account and start exploring.
//           </p>
//         </div>

//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             handleSendOtp();
//           }}
//           className="signup-form"
//           noValidate
//         >
//           {/* NAME */}

//           <div className="signup-field">
//             <label className="signup-label">Name</label>

//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="Enter your name"
//               className="signup-input"
//             />

//             {submitted && name && !nameValid && (
//               <p className="signup-error">Please enter a valid name.</p>
//             )}
//           </div>

//           {/* EMAIL */}

//           <div className="signup-field">
//             <label className="signup-label">Email</label>

//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your email"
//               className="signup-input"
//             />
//           </div>

//           {/* PHONE */}

//           <div className="signup-field">
//             <label className="signup-label">Phone Number</label>

//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: "8px",
//               }}
//             >
//               <span
//                 style={{
//                   padding: "11px 10px",
//                   border: "1px solid #d1d5db",
//                   borderRadius: "8px",
//                   background: "#f9fafb",
//                   color: "#374151",
//                   fontWeight: "600",
//                 }}
//               >
//                 +91
//               </span>

//               <input
//                 type="tel"
//                 value={phone}
//                 onChange={(e) =>
//                   setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
//                 }
//                 placeholder="Enter 10-digit phone number"
//                 className="signup-input"
//                 inputMode="numeric"
//                 maxLength={10}
//                 style={{ flex: 1 }}
//               />
//             </div>

//             {submitted && phone && !phoneValid && (
//               <p className="signup-error">
//                 Enter a valid 10-digit phone number.
//               </p>
//             )}
//           </div>

//           {/* PASSWORD */}

//           <div className="signup-field">
//             <label className="signup-label">Password</label>

//             <div className="signup-input-wrap">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Create your password"
//                 className="signup-input password-input"
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="signup-eye"
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>

//             <div className="signup-password-box">
//               <p className="signup-password-title">Password must contain:</p>

//               <div className="signup-password-rules">
//                 <PasswordRule valid={passwordRules.length}>
//                   At least 8 characters
//                 </PasswordRule>

//                 <PasswordRule valid={passwordRules.uppercase}>
//                   Start with an uppercase letter
//                 </PasswordRule>

//                 <PasswordRule valid={passwordRules.special}>
//                   At least 1 special character
//                 </PasswordRule>

//                 <PasswordRule valid={passwordRules.digit}>
//                   At least 1 digit
//                 </PasswordRule>
//               </div>

//               <p className="signup-example">
//                 Example: <strong>Abc@1234</strong>
//               </p>
//             </div>

//             {submitted && password && !passwordValid && (
//               <p className="signup-error">Password format mismatch</p>
//             )}
//           </div>

//           {/* CONFIRM PASSWORD */}

//           <div className="signup-field">
//             <label className="signup-label">Confirm Password</label>

//             <div className="signup-input-wrap">
//               <input
//                 type={showConfirmPassword ? "text" : "password"}
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//                 placeholder="Confirm your password"
//                 className="signup-input password-input"
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                 className="signup-eye"
//                 aria-label={
//                   showConfirmPassword
//                     ? "Hide confirm password"
//                     : "Show confirm password"
//                 }
//               >
//                 {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>

//             {submitted &&
//               passwordValid &&
//               confirmFilled &&
//               passwordsMismatch && (
//                 <p className="signup-error">Passwords do not match</p>
//               )}

//             {submitted && passwordValid && passwordsMatch && (
//               <p className="signup-success">
//                 <FaCheck />
//                 Passwords match
//               </p>
//             )}
//           </div>

//           {/* SEND OTP */}

//           <button type="submit" className="signup-button" disabled={sendingOtp}>
//             {sendingOtp ? "Sending OTP..." : "Verify Phone & Create Account"}
//           </button>
//         </form>

//         <div className="signup-login">
//           <p className="signup-login-text">
//             Already have an account?{" "}
//             <Link to="/login" className="signup-login-link">
//               Login
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignUp;

import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

import {
  FaEye,
  FaEyeSlash,
  FaUserPlus,
  FaCheck,
  FaCircle,
} from "react-icons/fa";

const SignUp = () => {
  const navigate = useNavigate();

  // ============================================================
  // FORM STATES
  // ============================================================

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [creatingAccount, setCreatingAccount] = useState(false);

  // ============================================================
  // PASSWORD RULES
  // ============================================================

  const passwordRules = {
    length: password.length >= 8,
    uppercase: /^[A-Z]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
    digit: /\d/.test(password),
  };

  const passwordValid =
    passwordRules.length &&
    passwordRules.uppercase &&
    passwordRules.special &&
    passwordRules.digit;

  // ============================================================
  // NAME VALIDATION
  // ============================================================

  const nameValid = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(name.trim());

  // ============================================================
  // PHONE VALIDATION
  // ============================================================

  const phoneValid = /^[6-9]\d{9}$/.test(phone);

  // ============================================================
  // PASSWORD MATCH
  // ============================================================

  const confirmFilled = confirmPassword.length > 0;

  const passwordsMatch =
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password === confirmPassword;

  const passwordsMismatch =
    confirmPassword.length > 0 && password !== confirmPassword;

  // ============================================================
  // CREATE ACCOUNT
  // ============================================================

  const handleCreateAccount = async (e) => {
    e.preventDefault();

    setSubmitted(true);

    // ----------------------------------------------------------
    // BASIC VALIDATION
    // ----------------------------------------------------------

    if (
      !name.trim() ||
      !email.trim() ||
      !phone ||
      !password ||
      !confirmPassword
    ) {
      toast.error("Please fill all fields");
      return;
    }

    // ----------------------------------------------------------
    // NAME VALIDATION
    // ----------------------------------------------------------

    if (!nameValid) {
      toast.error("Please enter a valid name");
      return;
    }

    // ----------------------------------------------------------
    // EMAIL VALIDATION
    // ----------------------------------------------------------

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!emailValid) {
      toast.error("Please enter a valid email address");
      return;
    }

    // ----------------------------------------------------------
    // PHONE VALIDATION
    // ----------------------------------------------------------

    if (!phoneValid) {
      toast.error("Enter a valid 10-digit phone number");
      return;
    }

    // ----------------------------------------------------------
    // PASSWORD VALIDATION
    // ----------------------------------------------------------

    if (!passwordValid) {
      toast.error("Password must follow all the required rules");
      return;
    }

    // ----------------------------------------------------------
    // CONFIRM PASSWORD
    // ----------------------------------------------------------

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setCreatingAccount(true);

      // ========================================================
      // CHECK EMAIL
      // ========================================================

      const existingEmail = await axios.get(
        `https://abhira-aura-api.onrender.com/users?email=${encodeURIComponent(email.trim())}`,
      );

      if (existingEmail.data.length > 0) {
        toast.error("Email already registered");
        return;
      }

      // ========================================================
      // CHECK PHONE
      // ========================================================

      const existingPhone = await axios.get(
        `https://abhira-aura-api.onrender.com/users?phone=${encodeURIComponent(phone)}`,
      );

      if (existingPhone.data.length > 0) {
        toast.error("Phone number already registered");
        return;
      }

      // ========================================================
      // CREATE NEW USER
      // ========================================================

      const newUser = {
        name: name.trim(),
        email: email.trim(),
        phone: phone,
        password: password,
        role: "user",
        phoneVerified: false,
      };

      // ========================================================
      // SAVE USER TO JSON SERVER
      // ========================================================

      const response = await axios.post(
        "https://abhira-aura-api.onrender.com/users",
        newUser,
      );

      // ========================================================
      // SUCCESS
      // ========================================================

      if (response.data) {
        toast.success("Account created successfully");

        // Small delay so user can see the toast
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      }
    } catch (error) {
      console.error("Create account error:", error);

      if (error.response) {
        toast.error(error.response.data?.message || "Unable to create account");
      } else {
        toast.error("Unable to connect to the server");
      }
    } finally {
      setCreatingAccount(false);
    }
  };

  // ============================================================
  // PASSWORD RULE COMPONENT
  // ============================================================

  const PasswordRule = ({ valid, children }) => {
    return (
      <div className={`signup-rule ${valid ? "valid" : ""}`}>
        {valid ? (
          <FaCheck className="signup-rule-icon" />
        ) : (
          <FaCircle className="signup-rule-icon" />
        )}

        <span>{children}</span>
      </div>
    );
  };

  // ============================================================
  // UI
  // ============================================================

  return (
    <div className="signup-page">
      <div className="signup-card">
        {/* ======================================================
            HEADER
        ====================================================== */}

        <div className="signup-header">
          <img
            src="/abhira-aura-logo.svg"
            alt="Abhira&Aura — The Art of Everyday Elegance"
            width="1200"
            height="330"
            style={{ width: "min(100%, 290px)", height: "auto", display: "block", margin: "0 auto 16px" }}
          />

          <h1 className="signup-title">Create Account</h1>

          <p className="signup-subtitle">
            Create your account and start exploring.
          </p>
        </div>

        {/* ======================================================
            FORM
        ====================================================== */}

        <form onSubmit={handleCreateAccount} className="signup-form" noValidate>
          {/* ====================================================
              NAME
          ==================================================== */}

          <div className="signup-field">
            <label className="signup-label">Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="signup-input"
              disabled={creatingAccount}
            />

            {submitted && name && !nameValid && (
              <p className="signup-error">Please enter a valid name.</p>
            )}
          </div>

          {/* ====================================================
              EMAIL
          ==================================================== */}

          <div className="signup-field">
            <label className="signup-label">Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="signup-input"
              disabled={creatingAccount}
            />
          </div>

          {/* ====================================================
              PHONE
          ==================================================== */}

          <div className="signup-field">
            <label className="signup-label">Phone Number</label>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  padding: "11px 10px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  background: "#f9fafb",
                  color: "#374151",
                  fontWeight: "600",
                }}
              >
                +91
              </span>

              <input
                type="tel"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="Enter 10-digit phone number"
                className="signup-input"
                inputMode="numeric"
                maxLength={10}
                style={{ flex: 1 }}
                disabled={creatingAccount}
              />
            </div>

            {submitted && phone && !phoneValid && (
              <p className="signup-error">
                Enter a valid 10-digit phone number.
              </p>
            )}
          </div>

          {/* ====================================================
              PASSWORD
          ==================================================== */}

          <div className="signup-field">
            <label className="signup-label">Password</label>

            <div className="signup-input-wrap">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create your password"
                className="signup-input password-input"
                disabled={creatingAccount}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="signup-eye"
                aria-label={showPassword ? "Hide password" : "Show password"}
                disabled={creatingAccount}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {/* PASSWORD RULES */}

            <div className="signup-password-box">
              <p className="signup-password-title">Password must contain:</p>

              <div className="signup-password-rules">
                <PasswordRule valid={passwordRules.length}>
                  At least 8 characters
                </PasswordRule>

                <PasswordRule valid={passwordRules.uppercase}>
                  Start with an uppercase letter
                </PasswordRule>

                <PasswordRule valid={passwordRules.special}>
                  At least 1 special character
                </PasswordRule>

                <PasswordRule valid={passwordRules.digit}>
                  At least 1 digit
                </PasswordRule>
              </div>

              <p className="signup-example">
                Example: <strong>Abc@1234</strong>
              </p>
            </div>

            {submitted && password && !passwordValid && (
              <p className="signup-error">Password format mismatch</p>
            )}
          </div>

          {/* ====================================================
              CONFIRM PASSWORD
          ==================================================== */}

          <div className="signup-field">
            <label className="signup-label">Confirm Password</label>

            <div className="signup-input-wrap">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="signup-input password-input"
                disabled={creatingAccount}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="signup-eye"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                disabled={creatingAccount}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {submitted &&
              passwordValid &&
              confirmFilled &&
              passwordsMismatch && (
                <p className="signup-error">Passwords do not match</p>
              )}

            {submitted && passwordValid && passwordsMatch && (
              <p className="signup-success">
                <FaCheck />
                Passwords match
              </p>
            )}
          </div>

          {/* ====================================================
              CREATE ACCOUNT BUTTON
          ==================================================== */}

          <button
            type="submit"
            className="signup-button"
            disabled={creatingAccount}
          >
            {creatingAccount ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* ======================================================
            LOGIN LINK
        ====================================================== */}

        <div className="signup-login">
          <p className="signup-login-text">
            Already have an account?{" "}
            <Link to="/login" className="signup-login-link">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
