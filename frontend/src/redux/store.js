import { configureStore } from "@reduxjs/toolkit";
import eventsReducer from "./slices/eventsSlice";
import matchesReducer from "./slices/matchesSlice";

const store = configureStore({
  reducer: {
    events: eventsReducer,
    matches: matchesReducer
  }
});

export default store;

