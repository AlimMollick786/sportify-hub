// import { configureStore } from "@reduxjs/toolkit";
// import notificationReducer from './notificationReducer';

// export const store = configureStore({
//   reducer: {
//     notifications: notificationReducer,
//   },
// });
// import { configureStore } from "@reduxjs/toolkit";
// import notificationReducer from "./features/notifications/notificationSlice"; // Import the slice

// export const store = configureStore({
//   reducer: {
//     notifications: notificationReducer,
//   },
// });

// export default store;

import { configureStore } from "@reduxjs/toolkit";
import notificationReducer from "./notificationReducer";

const store = configureStore({
  reducer: {
    notifications: notificationReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});

export default store;

