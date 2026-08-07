import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
      light: "#e3f2fd",
    },

    secondary: {
      main: "#9c27b0",
      light: "#f3e5f5",
    },

    success: {
      main: "#2e7d32",
      light: "#e8f5e9",
    },

    warning: {
      main: "#ed6c02",
      light: "#fff3e0",
    },

    error: {
      main: "#d32f2f",
      light: "#fdecea",
    },

    background: {
      default: "#f5f7fa",
      paper: "#ffffff",
    },

    text: {
      primary: "#212121",
      secondary: "#666666",
    },

    divider: "#eeeeee",
  },

  typography: {
    h5: {
      fontWeight: 700,
    },

    h6: {
      fontWeight: 700,
    },
  },

  components: {
    MuiCard: {
      defaultProps: {
        elevation: 2,
      },
    },
  },
});

export default theme;