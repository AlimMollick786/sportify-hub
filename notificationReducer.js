// import { createSlice } from "@reduxjs/toolkit";

// const notificationSlice = createSlice({
//   name: "notifications",
//   initialState: [],
//   reducers: {
//     addNotification: (state, action) => {
//       state.push(action.payload);
//     },
//   },
// });

// export const { addNotification } = notificationSlice.actions;
// export default notificationSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  notifications: [],
};

const notificationSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
    },
    clearNotifications: (state) => {
      state.notifications = [];
    },
  },
});

export const { addNotification, clearNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;

