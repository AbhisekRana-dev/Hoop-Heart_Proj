// import React from "react";
// import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import { Toaster } from "react-hot-toast";

// import Layout from "./pages/Layout";
// import Home from "./pages/Home";
// import CourseList from "./pages/CourseList";
// import Login from "./pages/Login";
// import SignUp from "./pages/SignUp";
// import Cart from "./pages/Cart";
// import AddCourse from "./pages/AddCourse";
// import UpdateCourse from "./pages/UpdateCourse";
// import Checkout from "./pages/Checkout";
// import ProductDetails from "./pages/ProductDetails";

// import {
//   Profile,
//   Orders,
//   CustomerCare,
//   AccountLayout,
// } from "./pages/AccountPages";

// import SavedAddresses from "./pages/SavedAddresses";
// import Wishlist from "./pages/Wishlist";
import AdminCoupons from "./pages/AdminCoupons";

// import AuthContext from "./context/AuthContext";
// import CartProvider from "./context/CartContext";

// import "./App.css";

// // ============================================================
// // ROUTER
// // ============================================================

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Layout />,
//     children: [
//       // ========================================================
//       // HOME
//       // ========================================================

//       {
//         index: true,
//         element: <Home />,
//       },

//       // ========================================================
//       // DESIGNS
//       // ========================================================

//       {
//         path: "designs",
//         element: <CourseList />,
//       },

//       // ========================================================
//       // PRODUCT DETAILS
//       // ========================================================

//       {
//         path: "details/:id",
//         element: <ProductDetails />,
//       },

//       // ========================================================
//       // CART
//       // ========================================================

//       {
//         path: "cart",
//         element: <Cart />,
//       },

//       // ========================================================
//       // CHECKOUT
//       // ========================================================

//       {
//         path: "checkout",
//         element: <Checkout />,
//       },

//       // ========================================================
//       // LOGIN
//       // ========================================================

//       {
//         path: "login",
//         element: <Login />,
//       },

//       // ========================================================
//       // SIGN UP
//       // ========================================================

//       {
//         path: "signup",
//         element: <SignUp />,
//       },

//       // ========================================================
//       // ADMIN - ADD COURSE
//       // ========================================================

//       {
//         path: "add",
//         element: <AddCourse />,
//       },

//       // ========================================================
//       // ADMIN - UPDATE COURSE
//       // ========================================================

//       {
//         path: "update/:id",
//         element: <UpdateCourse />,
//       },

//       // ========================================================
//       // PROFILE
//       // ========================================================

//       {
//         path: "profile",
//         element: (
//           <AccountLayout>
//             <Profile />
//           </AccountLayout>
//         ),
//       },

//       // ========================================================
//       // ORDERS
//       // ========================================================

//       {
//         path: "orders",
//         element: (
//           <AccountLayout>
//             <Orders />
//           </AccountLayout>
//         ),
//       },

//       // ========================================================
//       // SAVED ADDRESS
//       // ========================================================

//       {
//         path: "saved-address",
//         element: (
//           <AccountLayout>
//             <SavedAddresses />
//           </AccountLayout>
//         ),
//       },

//       // ========================================================
//       // WISHLIST
//       // ========================================================

//       {
//         path: "wishlist",
//         element: (
//           <AccountLayout>
//             <Wishlist />
//           </AccountLayout>
//         ),
//       },

//       // ========================================================
//       // ADMIN COUPONS
      {
        path: "admin/coupons",
        element: <AdminCoupons />,
      },

      // CUSTOMER CARE
//       // ========================================================

//       {
//         path: "customer-care",
//         element: (
//           <AccountLayout>
//             <CustomerCare />
//           </AccountLayout>
//         ),
//       },
//     ],
//   },
// ]);

// // ============================================================
// // APP
// // ============================================================

// const App = () => {
//   return (
//     <AuthContext>
//       <CartProvider>
//         {/* ======================================================
//             ROUTER
//         ====================================================== */}

//         <RouterProvider router={router} />

//         {/* ======================================================
//             ONE GLOBAL TOAST ONLY
//         ====================================================== */}

//         {/* <Toaster
//           position="top-right"
//           reverseOrder={false}
//           toastOptions={{
//             duration: 3000,
//             style: {
//               fontSize: "14px",
//               borderRadius: "10px",
//             },
//           }}
//         /> */}
//       </CartProvider>
//     </AuthContext>
//   );
// };

// export default App;

import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Layout from "./pages/Layout";
import Home from "./pages/Home";
import CourseList from "./pages/CourseList";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Cart from "./pages/Cart";
import AddCourse from "./pages/AddCourse";
import UpdateCourse from "./pages/UpdateCourse";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import Success from "./pages/Success";
import ProductDetails from "./pages/ProductDetails";

import {
  Profile,
  Orders,
  CustomerCare,
  AccountLayout,
} from "./pages/AccountPages";

import SavedAddresses from "./pages/SavedAddresses";
import Wishlist from "./pages/Wishlist";

import AuthContext from "./context/AuthContext";
import CartProvider from "./context/CartContext";

import "./App.css";

// ============================================================
// ROUTER
// ============================================================

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      // HOME
      {
        index: true,
        element: <Home />,
      },

      // DESIGNS
      {
        path: "designs",
        element: <CourseList />,
      },

      // PRODUCT DETAILS
      {
        path: "details/:id",
        element: <ProductDetails />,
      },

      // CART
      {
        path: "cart",
        element: <Cart />,
      },

      // CHECKOUT
      {
        path: "checkout",
        element: <Checkout />,
      },

      // PAYMENT
      {
        path: "payment",
        element: <Payment />,
      },

      // PAYMENT / ORDER SUCCESS
      {
        path: "success",
        element: <Success />,
      },

      // LOGIN
      {
        path: "login",
        element: <Login />,
      },

      // SIGN UP
      {
        path: "signup",
        element: <SignUp />,
      },

      // ADMIN - ADD PRODUCT
      {
        path: "add",
        element: <AddCourse />,
      },

      // ADMIN - UPDATE PRODUCT
      {
        path: "update/:id",
        element: <UpdateCourse />,
      },

      // PROFILE
      {
        path: "profile",
        element: (
          <AccountLayout>
            <Profile />
          </AccountLayout>
        ),
      },

      // ORDERS
      {
        path: "orders",
        element: (
          <AccountLayout>
            <Orders />
          </AccountLayout>
        ),
      },

      // SAVED ADDRESS
      {
        path: "saved-address",
        element: (
          <AccountLayout>
            <SavedAddresses />
          </AccountLayout>
        ),
      },

      // WISHLIST
      {
        path: "wishlist",
        element: (
          <AccountLayout>
            <Wishlist />
          </AccountLayout>
        ),
      },

      // CUSTOMER CARE
      {
        path: "customer-care",
        element: (
          <AccountLayout>
            <CustomerCare />
          </AccountLayout>
        ),
      },
    ],
  },
]);

// ============================================================
// APP
// ============================================================

const App = () => {
  return (
    <AuthContext>
      <CartProvider>
        <RouterProvider router={router} />

        {/* One global toast notification container */}
        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 3000,
            style: {
              fontSize: "14px",
              borderRadius: "10px",
            },
          }}
        />
      </CartProvider>
    </AuthContext>
  );
};

export default App;
