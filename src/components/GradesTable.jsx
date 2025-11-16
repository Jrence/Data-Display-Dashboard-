import React, { useState } from "react";
import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  TablePagination,
  TableSortLabel,
} from "@mui/material";

const grades = [
  { subject: "Web Dev", grade: 1.25 },
  { subject: "Database Management", grade: 1.50 },
  { subject: "Networking", grade: 1.75 },
  { subject: "App Dev", grade: 1.25 },
  { subject: "HCI", grade: 1.50 },
];

export default function GradesTable() {
  const [order, setOrder] = useState("asc");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(3);

  const handleSort = () => setOrder(order === "asc" ? "desc" : "asc");

  const sorted = [...grades].sort((a, b) =>
    order === "asc"
      ? a.subject.localeCompare(b.subject)
      : b.subject.localeCompare(a.subject)
  );

  return (
    <Paper sx={{ p: 2, boxShadow: 3 }}>
      <Typography variant="h6" gutterBottom>
        Grades Overview
      </Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel active direction={order} onClick={handleSort}>
                  Subject
                </TableSortLabel>
              </TableCell>
              <TableCell>Grade</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sorted
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, i) => (
                <TableRow key={i}>
                  <TableCell>{row.subject}</TableCell>
                  <TableCell>{row.grade}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={grades.length}
        rowsPerPage={rowsPerPage}
        page={page}
        rowsPerPageOptions={[3, 5]}
        onPageChange={(e, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
      />
    </Paper>
  );
}

// I made a table to show my grades for each subject.
// The table can sort the subjects alphabetically when I click the column.
// It also has pagination so I can see a few subjects at a time.
// I learned how to use React state and Material UI components like Table 
// and TablePagination.
// The easiest part was displaying the data, while the hardest 
// was setting up sorting and pagination.
// These features make the dashboard look more organized and easy to read.
// This project helped me understand how to display data clearly and 
// make a dashboard look neat.