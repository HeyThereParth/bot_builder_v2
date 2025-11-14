// Condition/MessageContainsNode.jsx
import { Box, Typography, TextField } from "@mui/material";
import { Handle, Position } from "@xyflow/react";

export default function MessageContainsNode({ data }) {
  return (
    <Box
      sx={{
        p: 2,
        minWidth: 200,
        borderRadius: "12px",
        border: "1px solid #e5e7eb",
        bgcolor: "#fffbeb",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      }}
    >
      <Typography
        sx={{
          fontWeight: 700,
          color: "#92400e",
          mb: 1,
          fontSize: "0.9rem",
        }}
      >
        🔍 Message Contains
      </Typography>

      <TextField
        placeholder="Keyword..."
        size="small"
        fullWidth
      />

      <Handle
        type="target"
        position={Position.Left}
        style={{ background: "#f59e0b" }}
      />

      {/* TRUE branch */}
      <Handle
        type="source"
        id="true"
        position={Position.Right}
        style={{ top: "30%", background: "#16a34a" }}
      />

      {/* FALSE branch */}
      <Handle
        type="source"
        id="false"
        position={Position.Right}
        style={{ top: "70%", background: "#dc2626" }}
      />
    </Box>
  );
}
