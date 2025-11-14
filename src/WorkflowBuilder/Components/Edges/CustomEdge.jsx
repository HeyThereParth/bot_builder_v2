// import React from "react";
// import { IconButton, Box } from "@mui/material";
// import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
// import {
//   BaseEdge,
//   EdgeLabelRenderer,
//   getBezierPath,
//   useReactFlow,
// } from "@xyflow/react";

// export default function CustomEdge({
//   id,
//   sourceX,
//   sourceY,
//   targetX,
//   targetY,
//   sourcePosition,
//   targetPosition,
//   style = {},
//   markerEnd,
// }) {
//   const { setEdges } = useReactFlow();

//   const [edgePath, labelX, labelY] = getBezierPath({
//     sourceX,
//     sourceY,
//     targetX,
//     targetY,
//     sourcePosition,
//     targetPosition,
//   });

//   const handleDelete = () =>
//     setEdges((edges) => edges.filter((edge) => edge.id !== id));

//   return (
//     <>
//       {/* Curved connection line */}
//       <BaseEdge
//         path={edgePath}
//         markerEnd={markerEnd}
//         style={{
//           strokeWidth: 2,
//           stroke: "#25D366", // WhatsApp green
//           ...style,
//         }}
//       />

//       {/* Floating delete button */}
//       <EdgeLabelRenderer>
//         <Box
//           sx={{
//             position: "absolute",
//             transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
//             pointerEvents: "all",
//           }}
//         >
//           <IconButton
//             size="small"
//             aria-label="delete edge"
//             onClick={handleDelete}
//             sx={{
//               width: 14,
//               height: 14,
//               minWidth: "auto",
//               padding: 0,
//               backgroundColor: "#25D366",
//               color: "#fff",
//               boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
//               "&:hover": {
//                 backgroundColor: "#128C7E",
//                 transform: "scale(1.1)",
//                 boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
//               },
//             }}
//           >
//             <CloseRoundedIcon fontSize="inherit" sx={{ fontSize: 14 }} />
//           </IconButton>
//         </Box>
//       </EdgeLabelRenderer>
//     </>
//   );
// }

import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
} from "@xyflow/react";
import { IconButton, Box } from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

export default function CustomEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
}) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });

  return (
    <>
      {/* Main line */}
      <BaseEdge
        id={id}
        path={edgePath}
        style={{ stroke: "#2563eb", strokeWidth: 2 }}
      />

      {/* Delete Button on Edge */}
      <EdgeLabelRenderer>
        <Box
          sx={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
            pointerEvents: "all",
          }}
        >
          <IconButton
            size="small"
            sx={{
              width: 20,
              height: 20,
              bgcolor: "#2563eb",
              color: "#fff",
              "&:hover": {
                bgcolor: "#1d4ed8",
              },
            }}
            onClick={() => {
              document.dispatchEvent(
                new CustomEvent("delete-edge", { detail: id })
              );
            }}
          >
            <CloseRoundedIcon sx={{ fontSize: 14 }} />
          </IconButton>
        </Box>
      </EdgeLabelRenderer>
    </>
  );
}
