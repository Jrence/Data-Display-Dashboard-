// src/components/Sidebar.jsx
import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SchoolIcon from "@mui/icons-material/School";
import GradeIcon from "@mui/icons-material/Grade";
import HelpIcon from "@mui/icons-material/Help";

const drawerWidth = 280;

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#1565c0",
          color: "#fff",
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="h5" fontWeight="bold" noWrap>
          🎓 Student Portal
        </Typography>
      </Box>

      <Divider sx={{ bgcolor: "rgba(255,255,255,0.3)" }} />

      <List sx={{ p: 0 }}>
        <ListItem button>
          <ListItemIcon sx={{ color: "#f8a50cff" }}><DashboardIcon /></ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItem>
        <ListItem button>
          <ListItemIcon sx={{ color: "#69f864ff" }}><SchoolIcon /></ListItemIcon>
          <ListItemText primary="Courses" />
        </ListItem>
        <ListItem button>
          <ListItemIcon sx={{ color: "#7ad9f4ff" }}><GradeIcon /></ListItemIcon>
          <ListItemText primary="Grades" />
        </ListItem>
        <ListItem button>
          <ListItemIcon sx={{ color: "#f37ff3ff" }}><HelpIcon /></ListItemIcon>
          <ListItemText primary="FAQs" />
        </ListItem>
      </List>
    </Drawer> 
  );
}

export const sidebarWidth = drawerWidth;


// I made a sidebar to navigate my student portal with links to Dashboard, Courses, Grades, and FAQs.
// It stays on the left and uses icons to make it easy to understand.
// I learned how to use React and Material-UI components like Drawer, List, and ListItem.
// The easiest part was adding icons and text to the list items.
// The hardest part was styling the sidebar with colors and spacing to make it look nice.
// This project helped me see how to organize a menu and make the dashboard easier to use.
// It also taught me how to style components and use colors to make the interface look more appealing.