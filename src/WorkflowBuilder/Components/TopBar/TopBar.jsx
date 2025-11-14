// src/modules/workflowBuilder/components/TopBar/TopBar.jsx

import { Box, TextField, Button, Typography, IconButton } from "@mui/material";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { useState } from "react";

export default function TopBar() {
  const [isEditing, setIsEditing] = useState(false);
  const [workflowName, setWorkflowName] = useState("Untitled Bot");

  const toggleEdit = () => {
    setIsEditing((prev) => !prev);
  };

  const finishEditing = () => {
    setIsEditing(false);
  };

  return (
    <Box
      sx={{
        height: 70,
        px: 3,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        bgcolor: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
        position: "sticky",
        top: 0,
        zIndex: 20,
      }}
    >
      {/* Left: Workflow Name (Editable) */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {isEditing ? (
          <>
            <TextField
              autoFocus
              variant="standard"
              value={workflowName}
              onChange={(e) => setWorkflowName(e.target.value)}
              onBlur={finishEditing}
              sx={{
                "& .MuiInputBase-root": {
                  fontSize: "1.2rem",
                  fontWeight: 600,
                },
              }}
            />

            <IconButton
              size="small"
              onClick={finishEditing}
              sx={{
                bgcolor: "#dbf4ff",
                "&:hover": { bgcolor: "#b9ecff" },
              }}
            >
              <CheckRoundedIcon fontSize="small" sx={{ color: "#0284c7" }} />
            </IconButton>
          </>
        ) : (
          <>
            <Typography
              variant="h6"
              fontWeight={600}
              onClick={toggleEdit}
              sx={{
                color: "#111827",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 1,
                "&:hover": {
                  color: "#2563eb",
                },
              }}
            >
              {workflowName}
            </Typography>

            <IconButton
              size="small"
              onClick={toggleEdit}
              sx={{
                bgcolor: "#f3f4f6",
                "&:hover": { bgcolor: "#e5e7eb" },
              }}
            >
              <EditRoundedIcon fontSize="small" sx={{ color: "#6b7280" }} />
            </IconButton>
          </>
        )}
      </Box>

      {/* Save Button */}
      <Button
        variant="contained"
        sx={{
          textTransform: "none",
          px: 3,
          py: 1,
          fontWeight: 600,
          borderRadius: "10px",
          bgcolor: "#2563eb",
          ":hover": {
            bgcolor: "#1d4ed8",
          },
        }}
      >
        Save
      </Button>
    </Box>
  );
}
