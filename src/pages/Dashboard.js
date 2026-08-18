import Header from "../layout/Header";
import { useSelector } from "react-redux";
import Sidebar from "../layout/Sidebar";
import Card from "../components/Card";
import DataTable from "../components/Table";
import { Box, Grid } from "@mui/material";
import summaryData from "../utils/data/summaryData";
import menuItems from "../utils/data/menuItems";
import attendanceData, {
  attendanceColumns,
} from "../utils/data/attendanceData";
function Dashboard() {
  const { user, token } = useSelector((state) => state.user);

  console.log("Redux user:", user);
  console.log("Redux token:", token);
  return (
    <>
 <Header
  companyName="FAZ Tec"
  userName={user?.fullName || user?.email || "Ali"}
    searchPlaceholder="Search employees..."
  appBarSx={{
    zIndex: (theme) => theme.zIndex.drawer + 1,
  }}
  toolbarSx={{
    display: "flex",
    justifyContent: "space-between",
  }}
  logoSectionSx={{
    display: "flex",
    alignItems: "center",
  }}
  searchSx={{
    backgroundColor: "background.paper",
    borderRadius: 1,
    width: "300px",
  }}
  userSectionSx={{
    display: "flex",
    alignItems: "center",
    gap: 2,
  }}
/>
<Sidebar
  menuItems={menuItems}
  drawerSx={{
    width: 240,
    "& .MuiDrawer-paper": {
      width: 240,
      boxSizing: "border-box",
      top: "64px",
      height: "calc(100% - 64px)",
    },
  }}
  listItemButtonSx={(isActive) => ({
    "&:hover": {
      backgroundColor: "action.hover",
    },
  
    "&.Mui-selected": {
      backgroundColor: "primary.light",
      borderRight: "3px solid",
      borderRightColor: "primary.main",
  
      "&:hover": {
        backgroundColor: "primary.light",
      },
    },
  })}
  listItemIconSx={(isActive) => ({
    color: isActive ? "primary.main" : "inherit",
  })}
  listItemTextSx={(isActive) => ({
    color: isActive ? "primary.main" : "inherit",
    "& .MuiTypography-root": {
      fontWeight: isActive ? 600 : 400,
    },
  })}
/>
<Box
  sx={{
    marginLeft: "240px",
    marginTop: "64px",
    padding: 3,
    backgroundColor: "background.default",
    minHeight: "calc(100vh - 64px)",
  }}
>
        <h1>Employee Dashboard</h1>

        <Grid container spacing={3} sx={{ mt: 1 }}>
          {summaryData.map((item) => (
            <Grid item xs={12} sm={6} md={3} key={item.title}>
             <Card
  {...item}
  cardSx={{
    borderRadius: 3,
    transition: "transform 0.2s, box-shadow 0.2s",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: 6,
    },
  }}
  contentSx={{
    display: "flex",
    alignItems: "center",
    gap: 2,
  }}
  iconBoxSx={{
    width: 56,
    height: 56,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
/>
            </Grid>
          ))}
        </Grid>
        <DataTable
  title="Attendance"
  data={attendanceData}
  columns={attendanceColumns}
  paperSx={{
    mt: 4,
    borderRadius: 3,
    overflow: "hidden",
  }}
  headerBoxSx={{
    p: 2,
    borderBottom: "1px solid",
    borderBottomColor: "divider",
  }}
  headerRowSx={{
    backgroundColor: "background.default",
  }}
  avatarBoxSx={{
    display: "flex",
    alignItems: "center",
    gap: 1.5,
  }}
  avatarSx={{
    width: 32,
    height: 32,
  }}
  chipSx={(bg, color) => ({
    backgroundColor: bg,
    color: color,
    fontWeight: 600,
  })}   
/>
      </Box>
    </>
  );
}

export default Dashboard;