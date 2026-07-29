import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import AttendanceTable from "../components/EmployeeTable";
import { Box, Grid } from "@mui/material";

import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";

const summaryData = [
  { title: "Total Employees", value: 128, icon: <PeopleAltIcon fontSize="large" />, color: "#1976d2", bg: "#e3f2fd" },
  { title: "Present Today", value: 112, icon: <EventAvailableIcon fontSize="large" />, color: "#2e7d32", bg: "#e8f5e9" },
  { title: "On Leave", value: 9, icon: <EventBusyIcon fontSize="large" />, color: "#ed6c02", bg: "#fff3e0" },
  { title: "New Hires", value: 5, icon: <PersonAddAlt1Icon fontSize="large" />, color: "#9c27b0", bg: "#f3e5f5" },
];

function Dashboard() {
  return (
    <>
      <Header />
      <Sidebar />

      <Box
        sx={{
          marginLeft: "240px",
          marginTop: "64px",
          padding: 3,
        }}
      >
        <h1>Employee Dashboard</h1>

        <Grid container spacing={3} sx={{ mt: 1 }}>
          {summaryData.map((item) => (
            <Grid item xs={12} sm={6} md={3} key={item.title}>
              <StatCard {...item} />
            </Grid>
          ))}
        </Grid>

        <AttendanceTable />
      </Box>
    </>
  );
}

export default Dashboard;