import React, { useState } from "react";
import { Box, Button, TextField, Typography, Stack } from "@mui/material";
import { Log } from "../middleware/logger.js"; // make sure logger.js is present

const URLForm = ({ onShorten, token }) => {
  const [url, setUrl] = useState("");
  const [shortcode, setShortcode] = useState("");
  const [validity, setValidity] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic URL validation
    if (!url || !/^https?:\/\//i.test(url)) {
      alert("Enter a valid URL (starting with http:// or https://)");
      await Log("frontend", "warn", "api", "Invalid URL submitted", token);
      return;
    }

    // Prepare payload
    const payload = {
      url,
      shortcode: shortcode.trim() !== "" ? shortcode.trim() : undefined,
      validity: validity.trim() !== "" ? parseInt(validity) : 30,
    };

    // Log and send data
    await Log("frontend", "info", "api", "URL submitted for shortening", token);
    onShorten(payload);

    // Clear form
    setUrl("");
    setShortcode("");
    setValidity("");
  };

  return (
    <Box
      sx={{
        maxWidth: 500,
        mx: "auto",
        my: 4,
        p: 3,
        border: "1px solid #ccc",
        borderRadius: 2,
        boxShadow: 2,
        backgroundColor: "#fafafa"
      }}
    >
      <Typography variant="h5" gutterBottom>
        🔗 Shorten Your URL
      </Typography>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Original URL"
            variant="outlined"
            fullWidth
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />
          <TextField
            label="Custom Shortcode (optional)"
            variant="outlined"
            fullWidth
            value={shortcode}
            onChange={(e) => setShortcode(e.target.value)}
          />
          <TextField
            label="Validity in minutes (default 30)"
            variant="outlined"
            fullWidth
            value={validity}
            onChange={(e) => setValidity(e.target.value)}
          />
          <Button type="submit" variant="contained" color="primary">
            Shorten URL
          </Button>
        </Stack>
      </form>
    </Box>
  );
};

export default URLForm;
