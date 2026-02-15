import React from "react";
import {
  Box,
  Drawer,
  List,
  ListItemText,
  Typography,
  IconButton,
  ListItemButton
} from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useTheme } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

const drawerWidth = 220;

function Layout({ children, toggleTheme }) {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <Box sx={{ display: "flex" }}>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="h6">
            SSPS AI
          </Typography>
        </Box>

        <List>

          <ListItemButton onClick={() => navigate("/dashboard")}>
            <ListItemText primary="Dashboard" />
          </ListItemButton>

          <ListItemButton
            onClick={() => {
              localStorage.clear();
              window.location.href = "/";
            }}
          >
            <ListItemText primary="Logout" />
          </ListItemButton>

        </List>

        <Box sx={{ position: "absolute", bottom: 20, left: 20 }}>
          <IconButton onClick={toggleTheme}>
            {theme.palette.mode === "light" ? (
              <DarkModeIcon />
            ) : (
              <LightModeIcon />
            )}
          </IconButton>
        </Box>

      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          minHeight: "100vh"
        }}
      >
        {children}
      </Box>

    </Box>
  );
}

export default Layout;
