// src/modules/workflowBuilder/components/LeftPanel/NodeCategoryList.jsx

import { Box, Typography } from "@mui/material";
import NodeCard from "./NodeCard";

// Small lists to start with — later move to utils/constants.js or dynamic config
const TRIGGER_NODES = [
  { label: "Customer Joined", type: "trigger-customerJoined" },
  { label: "Message Received", type: "trigger-messageReceived" },
  { label: "Time Delay", type: "trigger-timeDelay" },
];

const ACTION_NODES = [
  { label: "Send Text", type: "action-sendText" },
  { label: "Send Template", type: "action-sendTemplate" },
  { label: "Send Interactive", type: "action-sendInteractive" },
];

const CONDITION_NODES = [
  { label: "Message Contains", type: "condition-messageContains" },
  { label: "Variable Exists", type: "condition-variableExists" },
];

export default function NodeCategoryList({ selectedTab = 0 }) {
  let list = TRIGGER_NODES;
  if (selectedTab === 1) list = ACTION_NODES;
  if (selectedTab === 2) list = CONDITION_NODES;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
      }}
    >
      <Typography
        variant="subtitle2"
        sx={{
          fontWeight: 700,
          mb: 1,
          color: "#374151",
          fontSize: "0.82rem",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        Available Nodes
      </Typography>

      {list.map((node) => (
        <NodeCard key={node.type} label={node.label} type={node.type} />
      ))}
    </Box>
  );
}
