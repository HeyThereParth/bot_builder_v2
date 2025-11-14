// import React, { useCallback, useRef } from "react";
// import {
//   ReactFlow,
//   addEdge,
//   Background,
//   Controls,
//   useEdgesState,
//   useNodesState,
//   useReactFlow,
//   ReactFlowProvider,
// } from "@xyflow/react";
// import "@xyflow/react/dist/style.css";
// import { Box, Grid } from "@mui/material";
// import { initialEdges, initialNodes } from "./Workflow.constant";
// import CustomEdge from "./Components/Edges/CustomEdge";
// import Sidebar from "./Sidebar";

// const nodeTypes = {}; // add custom node types later
// const edgeTypes = { customEdge: CustomEdge };

// function WorkflowCanvas() {
//   const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
//   const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
//   const reactFlowWrapper = useRef(null);
//   const { screenToFlowPosition } = useReactFlow(); 

//   const onConnect = useCallback(
//     (connection) => {
//       const newEdge = {
//         ...connection,
//         id: `edge-${Date.now()}`,
//         type: "customEdge",
//         animated: true,
//       };
//       setEdges((eds) => addEdge(newEdge, eds));
//     },
//     [setEdges]
//   );

//   const onDragOver = useCallback((event) => {
//     event.preventDefault();
//     event.dataTransfer.dropEffect = "move";
//   }, []);

//   const onDrop = useCallback(
//     (event) => {
//       event.preventDefault();
//       const type = event.dataTransfer.getData("application/reactflow");
//       if (!type) return;

//       const bounds = reactFlowWrapper.current.getBoundingClientRect();
//       const position = screenToFlowPosition({
//         x: event.clientX - bounds.left,
//         y: event.clientY - bounds.top,
//       });

//       const newNode = {
//         id: `${type}-${Date.now()}`,
//         type,
//         position,
//         data: { label: `${type} node` },
//       };

//       setNodes((nds) => nds.concat(newNode));
//     },
//     [screenToFlowPosition, setNodes]
//   );

//   return (
//     <Grid container sx={{ height: "100vh", width: "100%" }}>
//       {/* Sidebar */}
//       <Grid item xs={2}>
//         <Sidebar />
//       </Grid>

//       {/* Canvas */}
//       <Grid item xs={10}>
//         <Box
//           ref={reactFlowWrapper}
//           sx={{
//             height: "100%",
//             width: 1000,
//             bgcolor: "#3d2d2dff",
//             borderRadius: 2,
//           }}
//         >
//           <ReactFlow
//             nodes={nodes}
//             edges={edges}
//             onNodesChange={onNodesChange}
//             onEdgesChange={onEdgesChange}
//             onConnect={onConnect}
//             onDrop={onDrop}
//             onDragOver={onDragOver}
//             nodeTypes={nodeTypes}
//             edgeTypes={edgeTypes}
//             fitView
//           >
//             <Background />
//             <Controls />
//           </ReactFlow>
//         </Box>
//       </Grid>
//     </Grid>
//   );
// }

// // ✅ Wrap it with provider here
// export default function Workflow() {
//   return (
//     <ReactFlowProvider>
//       <WorkflowCanvas />
//     </ReactFlowProvider>
//   );
// }
// src/modules/workflowBuilder/WorkflowBuilder.jsx

// src/modules/workflowBuilder/WorkflowBuilder.jsx

import { Box } from "@mui/material";
import TopBar from "./components/TopBar/TopBar";
import LeftPanel from "./components/LeftPanel/LeftPanel";
import Canvas from "./Components/Canvas/Canvas";

export default function WorkflowBuilder() {
  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#f3f4f6", // softer clean background
      }}
    >
      {/* Top Navigation Bar */}
      <TopBar />

      {/* Main Layout */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          overflow: "hidden",
          borderTop: "1px solid #e5e7eb",
        }}
      >
        {/* Left Sidebar */}
        <Box
          sx={{
            width: 270,
            bgcolor: "#ffffff",
            borderRight: "1px solid #e5e7eb",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            boxShadow: "2px 0 6px rgba(0,0,0,0.04)",
            zIndex: 2,
          }}
        >
          <LeftPanel />
        </Box>

        {/* Canvas Area */}
        <Box
          sx={{
            flex: 1,
            bgcolor: "#fafafa",
            height: "100%",
            position: "relative",
          }}
        >
          <Canvas />
        </Box>
      </Box>
    </Box>
  );
}
