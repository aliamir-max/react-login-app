import Header from "../layout/Header";
import Sidebar from "../layout/Sidebar";
import Card from "../components/Card";
import DataTable from "../components/Table";
import { Box, Grid } from "@mui/material";
import summaryData from "../utils/data/summaryData";
import attendanceData from "../utils/data/attendanceData";
import menuItems from "../utils/data/menuItems";
function Dashboard() {
  return (
    <>
 <Header
  companyName="FAZ Tec"
  userName="Ali"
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
    backgroundColor: "white",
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
      backgroundColor: "#f0f0f0",
    },
    "&.Mui-selected": {
      backgroundColor: "#e3f2fd",
      borderRight: "3px solid #1976d2",
      "&:hover": {
        backgroundColor: "#e3f2fd",
      },
    },
  })}
  listItemIconSx={(isActive) => ({
    color: isActive ? "#1976d2" : "inherit",
  })}
  listItemTextSx={(isActive) => ({
    color: isActive ? "#1976d2" : "inherit",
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
  paperSx={{
    mt: 4,
    borderRadius: 3,
    overflow: "hidden",
  }}
  headerBoxSx={{
    p: 2,
    borderBottom: "1px solid #eee",
  }}
  headerRowSx={{
    backgroundColor: "#fafafa",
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