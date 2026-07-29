import React from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Box,
  Typography,
  Chip,
} from "@mui/material";

const attendanceData = [
  {
    name: "Syed Mahmudul Hasan",
    role: "Flutter Developer",
    checkIn: "09:36",
    checkOut: "18:55",
    workingHours: "09h 02min",
    breakTime: "45min",
    extraHours: "+1h 30min",
    status: "Late",
  },
  {
    name: "Kamrul Hasan",
    role: "Backend Developer",
    checkIn: "09:00",
    checkOut: "18:30",
    workingHours: "09h 30min",
    breakTime: "1hr 05min",
    extraHours: "---",
    status: "In time",
  },
  {
    name: "Arfan Roky",
    role: "Front End Developer",
    checkIn: "09:36",
    checkOut: "18:55",
    workingHours: "09h 02min",
    breakTime: "30min",
    extraHours: "---",
    status: "In time",
  },
  {
    name: "Afsan Rahmatullah",
    role: "Full Stack Developer",
    checkIn: "09:10",
    checkOut: "16:55",
    workingHours: "09h 02min",
    breakTime: "45min",
    extraHours: "---",
    status: "In time",
  },
  {
    name: "Wasif Zaman Omee",
    role: "Full Stack Developer",
    checkIn: "09:36",
    checkOut: "18:55",
    workingHours: "09h 02min",
    breakTime: "45min",
    extraHours: "+1h 45min",
    status: "In time",
  },
];

function statusColor(status) {
  return status === "Late"
    ? { bg: "#fdecea", color: "#d32f2f" }
    : { bg: "#e8f5e9", color: "#2e7d32" };
}

export default function AttendanceTable() {
  return (
    <Paper elevation={2} sx={{ mt: 4, borderRadius: 3, overflow: "hidden" }}>
      <Box sx={{ p: 2, borderBottom: "1px solid #eee" }}>
        <Typography variant="h6" fontWeight="bold">
          Attendance
        </Typography>
      </Box>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#fafafa" }}>
              <TableCell>Employee</TableCell>
              <TableCell>Check In</TableCell>
              <TableCell>Check Out</TableCell>
              <TableCell>Working Hrs</TableCell>
              <TableCell>Break Time</TableCell>
              <TableCell>Extra Hrs</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {attendanceData.map((row) => {
              const { bg, color } = statusColor(row.status);
              return (
                <TableRow key={row.name} hover>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      <Avatar sx={{ width: 32, height: 32 }}>
                        {row.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>
                          {row.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {row.role}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>{row.checkIn}</TableCell>
                  <TableCell>{row.checkOut}</TableCell>
                  <TableCell>{row.workingHours}</TableCell>
                  <TableCell>{row.breakTime}</TableCell>
                  <TableCell>{row.extraHours}</TableCell>
                  <TableCell>
                    <Chip
                      label={row.status}
                      size="small"
                      sx={{
                        backgroundColor: bg,
                        color: color,
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}