import {
    AppBar,
    Toolbar,
    IconButton,
    Avatar,
    TextField,
    Typography,
    Box,
  } from "@mui/material";
  
  import NotificationsIcon from "@mui/icons-material/Notifications";
  
  function Header() {
    return (
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Typography variant="h6">FAZ Tec</Typography>
          </Box>
  
          <TextField
            size="small"
            placeholder="Search employees..."
            sx={{
              backgroundColor: "white",
              borderRadius: 1,
              width: "300px",
            }}
          />
  
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton color="inherit">
              <NotificationsIcon />
            </IconButton>
            <Avatar>A</Avatar>
            <Typography>Ali</Typography>
          </Box>
        </Toolbar>
      </AppBar>
    );
  }
  
  export default Header;