// src/theme.js
import { createTheme } from "@mui/material/styles";

// Get stored theme mode from localStorage, default to "light"
export const getStoredMode = () => localStorage.getItem("themeMode") || "light";

// Store theme mode in localStorage
export const storeMode = (mode) => localStorage.setItem("themeMode", mode);

// Create Material-UI theme
export default function getTheme(mode) {
  return createTheme({
    palette: {
      mode,
      ...(mode === "light"
        ? {
            primary: { main: "#1b97fcff" }, 
            secondary: { main: "#ffffff" }, 
            background: { default: "#f5f5f5" },
            text: { primary: "#000000" },
          }
        : {
            primary: { main: "#0a76ceff" },
            secondary: { main: "#ffffff" },
            background: { default: "#121212" },
            text: { primary: "#ffffff" },
          }),
    },
  });
}
