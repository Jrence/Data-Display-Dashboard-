// src/components/FAQSection.jsx
import React from "react";
import {
  Paper,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function FAQSection() {
  return (
    <Paper sx={{ p: 2, overflowY: "auto" }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        FAQs
      </Typography>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>How can I update my profile?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>Click the Edit button under "My Profile".</Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Where can I view my grades?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>Grades are shown in the "My Grades" panel.</Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Who do I contact for technical issues?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>Reach out to your admin or academic adviser.</Typography>
        </AccordionDetails>
      </Accordion>
    </Paper>
  );
}

// I made a FAQ section using React and Material UI.
// It has accordions that expand when you click the question.
// This makes it easy for users to find answers without seeing everything at once.
// I learned how to use the Accordion component and icons to make the UI interactive.
// The easiest part was using Typography because it’s simple for adding titles.
// The hardest part was setting up the Accordion since I needed to understand how it expands.
// It helped me understand how to organize information clearly on a dashboard.