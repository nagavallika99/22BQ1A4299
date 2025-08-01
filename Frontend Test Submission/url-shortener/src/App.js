import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./styles/App.css"; // Ensure styles are imported
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import ShortenerPage from "./pages/ShortenerPage.js";
import StatisticsPage from "./pages/StatisticsPage.js";

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMmJxMWE0Mjk5QHZ2aXQubmV0IiwiZXhwIjoxNzU0MDM1MTMyLCJpYXQiOjE3NTQwMzQyMzIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI1ODY2N2EwNi1kMmZlLTQ0OGMtOTI5MC02NmRjYzJhYWI1NzkiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJuYW1lcGFsbGkgbmFnYSB2YWxsaWthIiwic3ViIjoiMDY5OTgwMWEtZjdlYy00MWY4LTgzYzgtMmM5NTkzMmRmNzQwIn0sImVtYWlsIjoiMjJicTFhNDI5OUB2dml0Lm5ldCIsIm5hbWUiOiJuYW1lcGFsbGkgbmFnYSB2YWxsaWthIiwicm9sbE5vIjoiMjJicTFhNDI5OSIsImFjY2Vzc0NvZGUiOiJQblZCRlYiLCJjbGllbnRJRCI6IjA2OTk4MDFhLWY3ZWMtNDFmOC04M2M4LTJjOTU5MzJkZjc0MCIsImNsaWVudFNlY3JldCI6IkJFcUtzZVRhZkJIVVpBTlIifQ.Qwo5mkrANjcmMIrGE0_uimygUH35FCapDzOPS90X3rc";

const App = () => {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">🧪 AffordMed URL Shortener</Typography>
          <Box>
            <Button color="inherit" component={Link} to="/">Shorten</Button>
            <Button color="inherit" component={Link} to="/stats">Stats</Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Routes>
        <Route path="/" element={<ShortenerPage token={token} />} />
        <Route path="/stats" element={<StatisticsPage token={token} />} />
      </Routes>
    </Router>
  );
};

export default App;
