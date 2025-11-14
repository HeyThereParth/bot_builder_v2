// src/modules/workflowBuilder/components/LeftPanel/NodeTabs.jsx

import { Tabs, Tab, Box } from "@mui/material";

export default function NodeTabs({ value = 0, onChange, hasTrigger = false }) {
  return (
    <Box
      sx={{
        borderBottom: "1px solid #e5e7eb",
        bgcolor: "#ffffff",
      }}
    >
      <Tabs
        value={value}
        onChange={onChange}
        variant="fullWidth"
        TabIndicatorProps={{
          sx: {
            height: 3,
            bgcolor: "#18b906ff",
            borderRadius: 1,
          },
        }}
        sx={{
          minHeight: 48,
          "& .MuiTab-root": {
            minHeight: 48,
            fontWeight: 600,
            textTransform: "none",
            color: "#6b7280",
          },
          "& .Mui-selected": {
            // color: "#111827",
            color: "#059669 !important",
          },
        }}
      >
        <Tab label="Trigger" />
        <Tab label="Action" disabled={!hasTrigger} />
        <Tab label="Condition" disabled={!hasTrigger} />
      </Tabs>
    </Box>
  );
}
