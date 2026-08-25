import React from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import PaymentsIcon from "@mui/icons-material/Payments";
import SettingsIcon from "@mui/icons-material/Settings";
import TaskIcon from "@mui/icons-material/Task";

const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { text: "Tasks", icon: <TaskIcon />, path: "/tasks" },
    { text: "Employees", icon: <PeopleIcon />, path: "/employees" },
    { text: "Attendance", icon: <AccessTimeIcon />, path: "/attendance" },
    { text: "Leaves", icon: <EventAvailableIcon />, path: "/leaves" },
    { text: "Payroll", icon: <PaymentsIcon />, path: "/payroll" },
    { text: "Settings", icon: <SettingsIcon />, path: "/settings" },
  ];
  export default menuItems; 
