import React, { useState, useEffect } from "react";
import {
  Box,
  CssBaseline,
  Container,
  Grid,
  Typography,
  Divider,
  ThemeProvider,
  Stack,
  IconButton,
  Button,
  Tooltip,
} from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import getTheme, { getStoredMode, storeMode } from "./theme";

//  Import components
import Sidebar from "./components/Sidebar";
import GradesTable from "./components/GradesTable";
import ProfileCard from "./components/ProfileCard";
import ClassmatesTable from "./components/ClassmatesTable";
import FAQSection from "./components/FAQSection";

// Sidebar width from Sidebar.jsx
import { sidebarWidth } from "./components/Sidebar";

//  Profile + Classmates data
const myProfile = {
  name: "John Laurence Lagapa",
  avatar: "https://randomuser.me/api/portraits/men/41.jpg",
  course: "BS Information Technology",
  year: "3rd Year",
  status: "Online",
};

const classmates = [
  { name: "Maria Santos", course: "BSIT", status: "Online", unread: 3 },
  { name: "Jose Reyes", course: "BSIT", status: "Online", unread: 1 },
  { name: "Ana Cruz", course: "BSIT", status: "Offline", unread: 0 },
  { name: "Carlo Dela Cruz", course: "BSIT", status: "Online", unread: 5 },
  { name: "Liza Mendoza", course: "BSIT", status: "Offline", unread: 0 },
];

export default function App() {
  // Theme state
  const [mode, setMode] = useState(getStoredMode());
  const theme = getTheme(mode);

  useEffect(() => {
    storeMode(mode);
  }, [mode]);

  //  Pagination + Sorting state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(3);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("name");

  //  Sorting handler
  const handleSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  //  Pagination handlers
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  //  Sort + Slice classmates data
  const sortedClassmates = [...classmates].sort((a, b) => {
    if (orderBy === "name") {
      return order === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    }
    return 0;
  });
  const displayedRows = sortedClassmates.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: "flex", bgcolor: "background.default", color: "text.primary" }}>
        <CssBaseline />
        <Sidebar />

        {/*  Main Content Area */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            height: "100vh",
            p: 2,
            overflow: "hidden",
          }}
        >
          {/*  Top Bar */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Box>
              <Typography variant="h4" fontWeight="bold">
                Hello!
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Welcome back, John! Here’s your overview.
              </Typography>
            </Box>

            {/*  Dark/Light Mode Toggle + Logout */}
            <Stack direction="row" alignItems="center" spacing={1}>
              <Tooltip title={mode === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}>
                <IconButton
                  onClick={() => setMode(mode === "light" ? "dark" : "light")}
                  color="inherit"
                >
                  {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
                </IconButton>
              </Tooltip>

              <Button
                variant="contained"
                color="error"
                size="medium"
                sx={{ borderRadius: 2, px: 3, fontWeight: "bold" }}
                onClick={() => alert("You have logged out.")}
              >
                Logout
              </Button>
            </Stack>
          </Box>

          <Divider sx={{ mb: 2 }} />

          <Container maxWidth="xl" sx={{ p: 0, height: "84vh" }}>
            <Grid
              container
              spacing={1.5}
              sx={{
                height: "100%",
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                },
                gridTemplateRows: "repeat(2, 1fr)",
                gap: 2,
              }}
            >
              {/*  My Profile */}
              <ProfileCard profile={myProfile} />

              {/*  My Classmates */}
              <ClassmatesTable
                classmates={classmates}
                displayedRows={displayedRows}
                order={order}
                orderBy={orderBy}
                page={page}
                rowsPerPage={rowsPerPage}
                handleSort={handleSort}
                handleChangePage={handleChangePage}
                handleChangeRowsPerPage={handleChangeRowsPerPage}
              />

              {/*  My Grades */}
              <Box component="section">
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                  My Grades
                </Typography>
                <GradesTable compact />
              </Box>

              {/*  FAQ Section */}
              <FAQSection />
            </Grid>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
