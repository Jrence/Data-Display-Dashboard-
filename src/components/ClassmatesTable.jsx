// src/components/ClassmatesTable.jsx
import React from "react";
import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Avatar,
  Badge,
  Tooltip,
} from "@mui/material";
import { styled } from "@mui/material/styles";

const OnlineBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    backgroundColor: "#17ff2eff",
    color: "#17ff2eff",
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
  },
}));

export default function ClassmatesTable({
  classmates,
  displayedRows,
  order,
  orderBy,
  page,
  rowsPerPage,
  handleSort,
  handleChangePage,
  handleChangeRowsPerPage,
}) {
  return (
    <Paper sx={{ p: 2, height: "100%" }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        My Classmates
      </Typography>

      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell sortDirection={orderBy === "name" ? order : false}>
              <Tooltip title="Click to sort by name" arrow>
                <TableSortLabel
                  active={orderBy === "name"}
                  direction={order}
                  onClick={() => handleSort("name")}
                >
                  Student
                </TableSortLabel>
              </Tooltip>
            </TableCell>
            <TableCell>Course</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {displayedRows.map((mate, index) => (
            <TableRow key={index}>
              <TableCell sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Badge badgeContent={mate.unread} color="error" overlap="circular">
                  <OnlineBadge
                    overlap="circular"
                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                    variant={mate.status === "Online" ? "dot" : undefined}
                  >
                    <Avatar
                      src={`https://randomuser.me/api/portraits/${
                        mate.name.includes("Maria") || mate.name.includes("Liza") ? "women" : "men"
                      }/${index + 10}.jpg`}
                      sx={{ width: 46, height: 46 }}
                    />
                  </OnlineBadge>
                </Badge>
                {mate.name}
              </TableCell>
              <TableCell>{mate.course}</TableCell>
              <TableCell>
                <Typography color={mate.status === "Online" ? "success.main" : "text.secondary"}>
                  {mate.status}
                </Typography>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 0.5 }}>
        Page {page + 1} of {Math.ceil(classmates.length / rowsPerPage)}
      </Typography>

      <TablePagination
        rowsPerPageOptions={[3, 5]}
        component="div"
        count={classmates.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}

// The easiest component for me to use was the Typography because it was simple 
// and only needed a few lines to make nice-looking text. 
// The hardest one was the TablePagination since it had more settings 
// and I needed to figure out how to make it work properly. 
// These components make apps look more clean and organized, 
// which helps users find information faster. 
// The Badge and Tooltip are cool because they give extra details 
// without making the page messy. 
// In real apps, this can help people easily see who’s online 
// or get more info by just hovering. 
// Overall, using these components makes the app look modern and easier to use.