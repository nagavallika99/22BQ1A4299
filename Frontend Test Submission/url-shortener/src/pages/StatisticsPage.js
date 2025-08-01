import React, { useState } from "react";
import { Log } from "../middleware/logger.js";

import {
  Box,
  Button,
  TextField,
  Typography,
  Card,
  CardContent,
  Stack,
} from "@mui/material";
import axios from "axios";

const StatisticsPage = ({ token }) => {
  const [shortcode, setShortcode] = useState("");
  const [stats, setStats] = useState(null);

  const handleFetchStats = async () => {
    if (!shortcode.trim()) {
      alert("Please enter a shortcode");
      return;
    }

    try {
      const res = await axios.get(
        `/url-shortener/statistics/${shortcode.trim()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setStats(res.data);
      await Log("frontend", "info", "api", "Stats fetched successfully", token);
    } catch (err) {
      setStats(null);
      await Log(
        "frontend",
        "error",
        "api",
        `Failed to fetch stats for ${shortcode}`,
        token
      );
      alert("Failed to fetch stats. Make sure the shortcode exists.");
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", my: 4, p: 3 }}>
      <Typography variant="h5" gutterBottom>
        📈 Get URL Statistics
      </Typography>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <TextField
          label="Shortcode"
          variant="outlined"
          fullWidth
          value={shortcode}
          onChange={(e) => setShortcode(e.target.value)}
        />
        <Button variant="contained" onClick={handleFetchStats}>
          Fetch Stats
        </Button>
      </Stack>

      {stats && (
        <Card sx={{ mt: 2, backgroundColor: "#f9f9f9" }}>
          <CardContent>
            <Typography variant="body1">
              <b>Original URL:</b> {stats.originalUrl}
            </Typography>
            <Typography variant="body1">
              <b>Short URL:</b> http://short.ly/{shortcode}
            </Typography>
            <Typography variant="body1">
              <b>Created At:</b> {stats.createdAt}
            </Typography>
            <Typography variant="body1">
              <b>Expires At:</b> {stats.expiresAt}
            </Typography>
            <Typography variant="body1">
              <b>Click Count:</b> {stats.clickCount}
            </Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default StatisticsPage;
