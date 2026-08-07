import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";

const summaryData = [
  {
    title: "Total Employees",
    value: 128,
    icon: <PeopleAltIcon fontSize="large" />,
    color: "primary.main",
    bg: "primary.light",
  },

  {
    title: "Present Today",
    value: 112,
    icon: <EventAvailableIcon fontSize="large" />,
    color: "success.main",
    bg: "success.light",
  },

  {
    title: "On Leave",
    value: 9,
    icon: <EventBusyIcon fontSize="large" />,
    color: "warning.main",
    bg: "warning.light",
  },

  {
    title: "New Hires",
    value: 5,
    icon: <PersonAddAlt1Icon fontSize="large" />,
    color: "secondary.main",
    bg: "secondary.light",
  },
];

export default summaryData;