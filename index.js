// // import React from "react";
// // import ReactDOM from "react-dom/client";
// // import { ChakraProvider } from "@chakra-ui/react"; // ✅ Import ChakraProvider
// // import { Provider } from "react-redux";
// // import { store } from "./redux/reducers/store";
// // import App from "./App";

// // ReactDOM.createRoot(document.getElementById("root")).render(
// //   <Provider store={store}>
// //     <ChakraProvider>
// //       <App />
// //     </ChakraProvider>
// //   </Provider>
// // );

// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App";

// // Import Bootstrap (if using React-Bootstrap)
// import "bootstrap/dist/css/bootstrap.min.css";

// // Import Tailwind CSS styles
// import "./index.css"; // Ensure this file includes @tailwind directives

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

import React from "react";
import ReactDOM from "react-dom/client"; // ✅ Use createRoot
import { Provider } from "react-redux";
import store from "./redux/reducers/store";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root")); // ✅ Correct way in React 18
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
