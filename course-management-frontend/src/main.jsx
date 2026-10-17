// import ReactDOM from "react-dom/client";
// import App from "./App";
// import { Toaster } from "react-hot-toast";
// import AuthContext from "./context/AuthContext";
// let root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(
//   <AuthContext>
//     <App />
//     <Toaster />
//   </AuthContext>,
// );
// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App";

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
// );

// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App";

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
// );

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Toaster
      position="top-center"
      reverseOrder={false}
      gutter={8}
      toastOptions={{
        duration: 3000,

        style: {
          background: "#1f2937",
          color: "#ffffff",
          padding: "12px 20px",
          borderRadius: "10px",
          fontSize: "14px",
          fontWeight: "600",
          zIndex: 9999999,
        },

        success: {
          duration: 3000,
          iconTheme: {
            primary: "#22c55e",
            secondary: "#ffffff",
          },
        },

        error: {
          duration: 3000,
          iconTheme: {
            primary: "#ef4444",
            secondary: "#ffffff",
          },
        },
      }}
      containerStyle={{
        zIndex: 9999999,
      }}
    />

    <App />
  </React.StrictMode>,
);
