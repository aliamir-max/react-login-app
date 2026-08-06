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

  export default summaryData;