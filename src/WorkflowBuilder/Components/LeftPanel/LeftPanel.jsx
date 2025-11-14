// src/modules/workflowBuilder/components/LeftPanel/LeftPanel.jsx

import { Box, Paper } from "@mui/material";
import { useEffect, useState } from "react";
import NodeTabs from "./NodeTabs";
import NodeCategoryList from "./NodeCategoryList";

export default function LeftPanel() {
  const [selectedTab, setSelectedTab] = useState(0); // 0=Trigger,1=Action,2=Condition
  const [hasTrigger, setHasTrigger] = useState(false);

  useEffect(() => {
    // Listen for node-add events fired from Canvas on drop
    const handler = (e) => {
      const node = e?.detail;
      if (!node) return;
      // If the added node is a trigger (type starts with 'trigger-')
      if ((node.type || "").startsWith("trigger-")) {
        setHasTrigger(true);
      }
    };
    document.addEventListener("workflow-node-added", handler);
    return () => document.removeEventListener("workflow-node-added", handler);
  }, []);

  // If no trigger yet and user attempts to switch to Action/Condition, keep them disabled.
  const handleTabChange = (nextTab) => {
    if ((nextTab === 1 || nextTab === 2) && !hasTrigger) {
      // optionally show a toast or subtle feedback here
      // For now, prevent switching
      return;
    }
    setSelectedTab(nextTab);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        width: 270,
        height: "100%",
        borderRight: "1px solid #e5e7eb",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#ffffff",
      }}
    >
      <NodeTabs
        value={selectedTab}
        onChange={(e, v) => handleTabChange(v)}
        hasTrigger={hasTrigger}
      />

      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          p: 2,
        }}
      >
        <NodeCategoryList selectedTab={selectedTab} />
      </Box>
    </Paper>
  );
}
