// src/modules/workflowBuilder/components/LeftPanel/NodeCard.jsx

import { Paper, Typography } from "@mui/material";

export default function NodeCard({ label, type }) {
  const onDragStart = (event) => {
    event.dataTransfer.setData("node-type", type);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <Paper
      draggable
      onDragStart={onDragStart}
      elevation={0}
      sx={{
        p: 1.8,
        cursor: "grab",
        borderRadius: "10px",
        border: "1px solid #e5e7eb",
        bgcolor: "#ffffff",
        transition: "0.15s ease",
        "&:hover": {
          borderColor: "#18b906ff",
          bgcolor: "#dbf9e8ff",
          transform: "translateY(-1px)",
        //   boxShadow: "0 px 4px #18b906ff",
        },
        "&:active": {
          cursor: "grabbing",
        },
      }}
    >
      <Typography
        sx={{
          fontWeight: 600,
          color: "#374151",
          fontSize: "0.9rem",
        }}
      >
        {label}
      </Typography>
    </Paper>
  );
}
