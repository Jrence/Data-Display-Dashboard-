// src/components/ProfileCard.jsx
import React from "react";
import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableRow,
  TableCell,
  Avatar,
  Badge,
  Button,
  Stack,
} from "@mui/material";
import { styled } from "@mui/material/styles";

//  Online badge style
const OnlineBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    backgroundColor: "#17ff2eff",
    color: "#17ff2eff",
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
  },
}));

export default function ProfileCard({ profile }) {
  return (
    <Paper sx={{ p: 2, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        My Profile
      </Typography>

      <Table size="small">
        <TableBody>
          <TableRow>
            <TableCell sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Badge badgeContent={2} color="error" overlap="circular">
                <OnlineBadge
                  overlap="circular"
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  variant={profile.status === "Online" ? "dot" : undefined}
                >
                  <Avatar src={profile.avatar} sx={{ width: 58, height: 58 }} />
                </OnlineBadge>
              </Badge>
              <Typography fontWeight="bold" fontSize="1.1rem">
                {profile.name}
              </Typography>
            </TableCell>
          </TableRow>
          <TableRow><TableCell>Course: {profile.course}</TableCell></TableRow>
          <TableRow><TableCell>Year Level: {profile.year}</TableCell></TableRow>
          <TableRow><TableCell>Status: {profile.status}</TableCell></TableRow>
        </TableBody>
      </Table>

      <Stack direction="row" spacing={1.5} mt={2} justifyContent="center">
        <Button variant="contained">Edit</Button>
        <Button variant="outlined" color="success">Add</Button>
        <Button variant="outlined" color="error">Delete</Button>
      </Stack>
    </Paper>
  );
}

// I made a card to show my profile like my name, course, year level, and if I’m online.
// The card shows a green dot when I’m online and puts all my info in a table.
// It also has buttons to edit, add, or delete my profile.
// I found using Typography and Button components the easiest because they were simple to customize.
// The hardest part was styling the badge to show when I’m online.
// These components make an app look more organized and easy to use, which helps users understand information faster. 