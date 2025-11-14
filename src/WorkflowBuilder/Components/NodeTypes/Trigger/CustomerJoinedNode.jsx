// Trigger/CustomerJoinedNode.jsx
import { Box, Typography } from "@mui/material";
import { Handle, Position } from "@xyflow/react";

export default function CustomerJoinedNode({ data }) {
  return (
    <Box
      sx={{
        p: 2,
        minWidth: 180,
        borderRadius: "12px",
        border: "1px solid #e5e7eb",
        bgcolor: "#ecfdf5",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      }}
    >
      <Typography
        sx={{
          fontWeight: 700,
          color: "#065f46",
          fontSize: "0.9rem",
        }}
      >
        👤 Customer Joined
      </Typography>

      <Handle
        type="source"
        position={Position.Right}
        style={{ background: "#10b981" }}
      />
    </Box>
  );
}
