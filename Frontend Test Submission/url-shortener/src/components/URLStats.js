import React from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  Paper,
} from "@mui/material";

const URLStats = ({ urls }) => {
  if (!urls || urls.length === 0) {
    return (
      <Typography sx={{ textAlign: "center", mt: 4 }}>
        No shortened URLs yet.
      </Typography>
    );
  }

  return (
    <Box sx={{ mx: "auto", my: 4, maxWidth: "90%" }}>
      <Typography variant="h6" gutterBottom>
        📊 Shortened URL Statistics
      </Typography>
      <Paper elevation={3}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Original URL</b></TableCell>
              <TableCell><b>Shortcode</b></TableCell>
              <TableCell><b>Short URL</b></TableCell>
              <TableCell><b>Created At</b></TableCell>
              <TableCell><b>Expiry</b></TableCell>
              <TableCell><b>Click Count</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {urls.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.originalUrl}</TableCell>
                <TableCell>{item.shortcode}</TableCell>
                <TableCell>
                  <a
                    href={item.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.shortUrl}
                  </a>
                </TableCell>
                <TableCell>{item.createdAt}</TableCell>
                <TableCell>{item.expiresAt}</TableCell>
                <TableCell>{item.clickCount || 0}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default URLStats;
