import React, { useState } from "react";
import URLForm from "../components/URLForm.js";
import URLStats from "../components/URLStats.js";
import { Log } from "../middleware/logger.js";
import axios from "axios";
import { Container, Typography } from "@mui/material";

const ShortenerPage = () => {
  const [shortenedUrls, setShortenedUrls] = useState([]);
  const [token] = useState("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMmJxMWE0Mjk5QHZ2aXQubmV0IiwiZXhwIjoxNzU0MDM1MTMyLCJpYXQiOjE3NTQwMzQyMzIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI1ODY2N2EwNi1kMmZlLTQ0OGMtOTI5MC02NmRjYzJhYWI1NzkiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJuYW1lcGFsbGkgbmFnYSB2YWxsaWthIiwic3ViIjoiMDY5OTgwMWEtZjdlYy00MWY4LTgzYzgtMmM5NTkzMmRmNzQwIn0sImVtYWlsIjoiMjJicTFhNDI5OUB2dml0Lm5ldCIsIm5hbWUiOiJuYW1lcGFsbGkgbmFnYSB2YWxsaWthIiwicm9sbE5vIjoiMjJicTFhNDI5OSIsImFjY2Vzc0NvZGUiOiJQblZCRlYiLCJjbGllbnRJRCI6IjA2OTk4MDFhLWY3ZWMtNDFmOC04M2M4LTJjOTU5MzJkZjc0MCIsImNsaWVudFNlY3JldCI6IkJFcUtzZVRhZkJIVVpBTlIifQ.Qwo5mkrANjcmMIrGE0_uimygUH35FCapDzOPS90X3rc");

  const handleShorten = async (payload) => {
    try {
      const res = await axios.post("https://corsproxy.io/?http://20.244.56.144/url-shortener/shorten", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization'
        }
      });

      setShortenedUrls((prev) => [...prev, res.data]);
    } catch (err) {
      await Log("frontend", "error", "api", `Failed to shorten URL: ${err?.message}`, token);
      alert("❌ Failed to shorten URL. Check console or logs.");
      console.error("Shorten error:", err);
      if (err.response) {
        console.error("API response:", err.response.data);
      }
    }
  };

  return (
    <Container>
      <Typography variant="h4" align="center" mt={4} mb={2}>
        🌐 URL Shortener
      </Typography>
      <URLForm onShorten={handleShorten} token={token} />
      <URLStats urls={shortenedUrls} />
    </Container>
  );
};

export default ShortenerPage;