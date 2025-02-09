import React from "react";
import { AppBar, Toolbar, Typography, InputBase } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const Topbar = () => {
  return (
    <AppBar position="static" sx={{ backgroundColor: "white", boxShadow: 1 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, color: "black" }}>
          Dashboard
        </Typography>
        <div style={{ position: "relative" }}>
          <SearchIcon style={{ position: "absolute", top: "50%", left: "8px", transform: "translateY(-50%)", color: "gray" }} />
          <InputBase
            placeholder="Search…"
            sx={{
              paddingLeft: "30px",
              backgroundColor: "#f1f3f4",
              borderRadius: "5px",
              width: "200px",
            }}
          />
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
