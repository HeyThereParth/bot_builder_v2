// import { useState } from "react";
// import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";
// import Workflow from "./Workflow/Workflow.jsx";
// // import { Workflow } from "./Workflow/Workflow";

// const theme = createTheme({
//   palette: {
//     mode: "light", // you can switch to 'dark'
//   },
// });

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Workflow />
//     </ThemeProvider>
//   );
// }

// export default App;
// src/App.jsx

import React from "react";
import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";
import WorkflowBuilder from "./WorkflowBuilder/WorkflowBuilder";
// import WorkflowBuilder from "./modules/WorkflowBuilder/WorkflowBuilder";

const theme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#f5f7fa",
    },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <WorkflowBuilder />
    </ThemeProvider>
  );
}
