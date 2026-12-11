
import { createContext, useState, useMemo } from "react";
import { createTheme } from "@mui/material/styles";

// PREMIUM COLOR TOKENS
export const tokens = (mode) => ({
  ...(mode === "dark"
    ? {
      grey: {
        100: "#F8FAFC",
        200: "#E2E8F0",
        300: "#CBD5E1",
        400: "#94A3B8",
        500: "#64748B",
        600: "#475569",
        700: "#334155",
        800: "#1E293B",
        900: "#0F172A",
      },

      primary: {
        100: "#DBEAFE",
        200: "#BFDBFE",
        300: "#93C5FD",
        400: "#60A5FA",
        500: "#3B82F6",
        600: "#2563EB",
        700: "#1D4ED8",
        800: "#1E40AF",
        900: "#1E3A8A",
      },

      greenAccent: {
        100: "#D1FAE5",
        200: "#A7F3D0",
        300: "#6EE7B7",
        400: "#34D399",
        500: "#10B981",
        600: "#059669",
        700: "#047857",
        800: "#065F46",
        900: "#064E3B",
      },

      redAccent: {
        100: "#FEE2E2",
        200: "#FECACA",
        300: "#FCA5A5",
        400: "#F87171",
        500: "#EF4444",
        600: "#DC2626",
        700: "#B91C1C",
        800: "#991B1B",
        900: "#7F1D1D",
      },

      blueAccent: {
        100: "#DBEAFE",
        200: "#BFDBFE",
        300: "#93C5FD",
        400: "#60A5FA",
        500: "#3B82F6",
        600: "#2563EB",
        700: "#1D4ED8",
        800: "#1E40AF",
        900: "#1E3A8A",
      },
    }
    : {
      grey: {
        100: "#0F172A",
        200: "#1E293B",
        300: "#334155",
        400: "#475569",
        500: "#64748B",
        600: "#94A3B8",
        700: "#CBD5E1",
        800: "#E2E8F0",
        900: "#F8FAFC",
      },

      primary: {
        100: "#1E3A8A",
        200: "#1E40AF",
        300: "#1D4ED8",
        400: "#2563EB",
        500: "#3B82F6",
        600: "#60A5FA",
        700: "#93C5FD",
        800: "#BFDBFE",
        900: "#DBEAFE",
      },

      greenAccent: {
        100: "#064E3B",
        200: "#065F46",
        300: "#047857",
        400: "#059669",
        500: "#10B981",
        600: "#34D399",
        700: "#6EE7B7",
        800: "#A7F3D0",
        900: "#D1FAE5",
      },

      redAccent: {
        100: "#7F1D1D",
        200: "#991B1B",
        300: "#B91C1C",
        400: "#DC2626",
        500: "#EF4444",
        600: "#F87171",
        700: "#FCA5A5",
        800: "#FECACA",
        900: "#FEE2E2",
      },

      blueAccent: {
        100: "#1E3A8A",
        200: "#1E40AF",
        300: "#1D4ED8",
        400: "#2563EB",
        500: "#3B82F6",
        600: "#60A5FA",
        700: "#93C5FD",
        800: "#BFDBFE",
        900: "#DBEAFE",
      },
    }),
});

// THEME SETTINGS
export const themeSettings = (mode) => {
  const colors = tokens(mode);
  const isDark = mode === "dark";

  return {
    palette: {
      mode,

      primary: {
        main: "#3B82F6",
        light: "#60A5FA",
        dark: "#1D4ED8",
        contrastText: "#FFFFFF",
      },

      secondary: {
        main: "#10B981",
        light: "#34D399",
        dark: "#059669",
        contrastText: "#FFFFFF",
      },

      success: {
        main: "#10B981",
      },

      error: {
        main: "#EF4444",
      },

      warning: {
        main: "#F59E0B",
      },

      info: {
        main: "#0EA5E9",
      },

      neutral: {
        dark: colors.grey[300],
        main: colors.grey[500],
        light: colors.grey[700],
      },

      grey: colors.grey,

      background: {
        default: isDark ? "#0B1120" : "#F8FAFC",
        paper: isDark ? "#151F32" : "#FFFFFF",
      },

      text: {
        primary: isDark ? "#F8FAFC" : "#0F172A",
        secondary: isDark ? "#94A3B8" : "#64748B",
        disabled: isDark ? "#64748B" : "#94A3B8",
      },

      divider: isDark ? "#293548" : "#E2E8F0",

      action: {
        hover: isDark
          ? "rgba(255,255,255,0.06)"
          : "rgba(15,23,42,0.04)",

        selected: isDark
          ? "rgba(59,130,246,0.16)"
          : "rgba(59,130,246,0.10)",
      },
    },

    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',

      fontSize: 13,

      h1: {
        fontSize: 40,
        fontWeight: 700,
      },

      h2: {
        fontSize: 32,
        fontWeight: 700,
      },

      h3: {
        fontSize: 26,
        fontWeight: 600,
      },

      h4: {
        fontSize: 22,
        fontWeight: 600,
      },

      h5: {
        fontSize: 18,
        fontWeight: 600,
      },

      h6: {
        fontSize: 15,
        fontWeight: 600,
      },

      body1: {
        fontSize: 14,
      },

      body2: {
        fontSize: 13,
      },

      button: {
        textTransform: "none",
        fontWeight: 600,
      },
    },

    shape: {
      borderRadius: 10,
    },

    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: isDark ? "#0B1120" : "#F8FAFC",
            transition: "background-color 0.3s ease",
          },

          "*": {
            scrollbarWidth: "thin",
            scrollbarColor: isDark
              ? "#334155 #0B1120"
              : "#CBD5E1 #F8FAFC",
          },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            backgroundColor: isDark ? "#151F32" : "#FFFFFF",

            border: isDark
              ? "1px solid #293B55"
              : "1px solid #E2E8F0",

            borderRadius: 12,

            boxShadow: isDark
              ? "0px 0px 20px -8px rgba(0, 0, 0, 0.85)"
              : "0px 0px 15px -10px rgba(0, 0, 0, 0.75)",

            transition: "all 0.3s ease",

            "&:hover": {
              boxShadow: isDark
                ? "0 8px 25px rgba(0,0,0,0.45)"
                : "0 8px 20px rgba(15,23,42,0.10)",

              borderColor: isDark ? "#3B82F6" : "#CBD5E1",
            },
          },
        },
      },

      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",

            backgroundColor: isDark ? "#151F32" : "#FFFFFF",

            border: `1px solid ${isDark ? "#293B55" : "#E2E8F0"}`,
            boxShadow: isDark
              ? "0px 0px 20px -8px rgba(0, 0, 0, 0.85)"
              : "0px 0px 15px -10px rgba(0, 0, 0, 0.75)",
          },
        },
      },

      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            boxShadow: "none",
          },
        },
      },

      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 8,
          },
        },
      },
    },
  };
};

// COLOR MODE CONTEXT
export const ColorModeContext = createContext({
  toggleColorMode: () => { },
});

// CUSTOM THEME HOOK
export const useMode = () => {
  const [mode, setMode] = useState("light");

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prev) =>
          prev === "light" ? "dark" : "light"
        );
      },
    }),
    []
  );

  const theme = useMemo(
    () => createTheme(themeSettings(mode)),
    [mode]
  );

  return [theme, colorMode];
};
