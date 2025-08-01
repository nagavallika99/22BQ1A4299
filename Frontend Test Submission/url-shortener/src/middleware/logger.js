import axios from "axios";


// Update the LOG_API to use relative URL
const LOG_API = "/evaluation-service/logs";

/**
 * Reusable log function to send logs to the evaluation server.
 * 
 * @param {("frontend")} stack - Must be "frontend"
 * @param {("debug"|"info"|"warn"|"error"|"fatal")} level - Log severity
 * @param {("api")} pkg - Must be "api" for frontend
 * @param {string} message - Descriptive log message
 * @param {string} token - Bearer token for authorization
 */
export const Log = async (stack, level, pkg, message, token) => {
  try {
    const response = await axios.post(
      LOG_API,
      {
        stack,
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
      }
    );
    return response.data;
  } catch (err) {
    console.error("🚨 Failed to log event:", err.response?.data || err.message);
    return null;
  }
};
