import { configureStore } from "@reduxjs/toolkit";
import eventsReducer from "./slices/eventsSlice.js";
import matchesReducer from "./slices/matchesSlice.js";

const store = configureStore({
  reducer: {
    events: eventsReducer,
    matches: matchesReducer
  }
});

export default store;

