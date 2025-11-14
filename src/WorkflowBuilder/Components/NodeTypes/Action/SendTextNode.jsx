// Action/SendTextNode.jsx
import { Box, Typography, TextField } from "@mui/material";
import { Handle, Position } from "@xyflow/react";

export default function SendTextNode({ data }) {
  return (
    <Box
      sx={{
        p: 2,
        minWidth: 200,
        borderRadius: "12px",
        border: "1px solid #e5e7eb",
        bgcolor: "#eff6ff",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      }}
    >
      <Typography
        sx={{
          fontWeight: 700,
          color: "#1d4ed8",
          mb: 1,
          fontSize: "0.9rem",
        }}
      >
        💬 Send Text
      </Typography>

      <TextField
        placeholder="Write a message..."
        size="small"
        fullWidth
        sx={{ mt: 1 }}
      />

      <Handle
        type="target"
        position={Position.Left}
        style={{ background: "#3b82f6" }}
      />
      <Handle
        type="source"
        position={Position.Right}
        style={{ background: "#3b82f6" }}
      />
    </Box>
  );
}
