import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Mock data for matches
const mockMatches = [
  { id: 1, team1: "Team A", team2: "Team B", score: "2-1" },
  { id: 2, team1: "Team C", team2: "Team D", score: "1-1" },
  { id: 3, team1: "Team E", team2: "Team F", score: "3-2" }
];

// Fake API call using a Promise
export const fetchMatches = createAsyncThunk("matches/fetchMatches", async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockMatches), 500); // Simulate delay
  });
});

const matchesSlice = createSlice({
  name: "matches",
  initialState: { matches: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMatches.pending, (state) => { state.status = "loading"; })
      .addCase(fetchMatches.fulfilled, (state, action) => { 
        state.status = "succeeded"; 
        state.matches = action.payload; 
      })
      .addCase(fetchMatches.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  }
});

export default matchesSlice.reducer;
