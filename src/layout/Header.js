import {
  AppBar,
  Toolbar,
  IconButton,
  Avatar,
  TextField,
  Typography,
  Box,
  Button,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

import { signOut } from "firebase/auth";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { auth } from "../firebase/firebaseConfig";
import { logout } from "../redux/slice/userSlice";
function Header({
  companyName,
  userName,
  searchPlaceholder,
  appBarSx,
  toolbarSx,
  searchSx,
  userSectionSx,
  logoSectionSx,
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);

      dispatch(logout());

      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <AppBar position="fixed" sx={appBarSx}>
      <Toolbar sx={toolbarSx}>

        <Box sx={logoSectionSx}>
          <Typography variant="h6">
            {companyName}
          </Typography>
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

          <Typography>
            {userName}
          </Typography>

          <Button
            variant="outlined"
            color="inherit"
            onClick={handleLogout}
          >
            Logout
          </Button>

        </Box>

      </Toolbar>
    </AppBar>
  );
}

export default Header;