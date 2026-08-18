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
  
  function Header({
    companyName,
    userName,
    searchPlaceholder,
    appBarSx,
    toolbarSx,
    searchSx,
    userSectionSx,
    logoSectionSx,
  })
  {
    return (
<AppBar
  position="fixed"
  sx={appBarSx}
>      
<Toolbar sx={toolbarSx}>
<Box sx={logoSectionSx}>
  <Typography variant="h6">{companyName}</Typography>
    </Box>
     <TextField
  size="small"
  placeholder={searchPlaceholder}
  sx={searchSx}
/>
  
<Box sx={userSectionSx}>
              <IconButton color="inherit">
              <NotificationsIcon />
            </IconButton>
            <Avatar>
  {userName?.trim()?.charAt(0)?.toUpperCase() || "U"}
</Avatar>
            <Typography>{userName}</Typography>       
               </Box>
        </Toolbar>
      </AppBar>
    );
  }
  export default Header;