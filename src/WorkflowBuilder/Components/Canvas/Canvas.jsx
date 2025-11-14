// src/modules/workflowBuilder/components/Canvas/Canvas.jsx

import { Box } from "@mui/material";
import {
  ReactFlow,
  Background,
  useReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  ReactFlowProvider,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import { useCallback, useEffect, useRef } from "react";
import { nodeTypes } from "../NodeTypes";
import CustomEdge from "../Edges/CustomEdge";
import { validateConnection } from "../Utils/validators";

const edgeTypes = {
  custom: CustomEdge,
};

// --------------------------------------------------
// Floating Toolbar button style
// --------------------------------------------------
const toolbarButton = {
  bgcolor: "#ffffff",
  border: "1px solid #e5e7eb",
  borderRadius: "10px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  width: 42,
  height: 42,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  userSelect: "none",
  fontSize: "20px",
  transition: "0.15s ease",
  "&:hover": { bgcolor: "#f3f4f6" },
};

function CanvasInner() {
  const reactFlowWrapper = useRef(null);

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const { screenToFlowPosition, zoomIn, zoomOut, fitView } = useReactFlow();

  // --------------------------------------------------
  // DRAG OVER
  // --------------------------------------------------
  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  // --------------------------------------------------
  // DROP NEW NODE
  // --------------------------------------------------
  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData("node-type");
      if (!type) return;

      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = screenToFlowPosition({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const newNode = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: { label: type },
      };

      setNodes((nds) => {
        const next = [...nds, newNode];

        // Notify other parts (LeftPanel → for enabling Action tabs)
        document.dispatchEvent(
          new CustomEvent("workflow-node-added", { detail: newNode })
        );

        return next;
      });
    },
    [screenToFlowPosition, setNodes]
  );

  // --------------------------------------------------
  // DELETE EDGE (via CustomEdge)
  // --------------------------------------------------
  useEffect(() => {
    const handleDeleteEdge = (e) => {
      const edgeId = e.detail;
      setEdges((eds) => eds.filter((edge) => edge.id !== edgeId));
    };

    document.addEventListener("delete-edge", handleDeleteEdge);
    return () => document.removeEventListener("delete-edge", handleDeleteEdge);
  }, [setEdges]);

  // --------------------------------------------------
  // DELETE NODE (via node X button)
  // --------------------------------------------------
  useEffect(() => {
    const handleDeleteNode = (e) => {
      const nodeId = e.detail;

      setNodes((nds) => nds.filter((n) => n.id !== nodeId));
      setEdges((eds) =>
        eds.filter((e) => e.source !== nodeId && e.target !== nodeId)
      );
    };

    document.addEventListener("delete-node", handleDeleteNode);
    return () => document.removeEventListener("delete-node", handleDeleteNode);
  }, [setNodes, setEdges]);

  // --------------------------------------------------
  // DELETE SELECTED nodes/edges (Delete key)
  // --------------------------------------------------
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Delete" || e.key === "Backspace") {
        setNodes((nds) => nds.filter((n) => !n.selected));
        setEdges((eds) => eds.filter((e) => !e.selected));
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [setNodes, setEdges]);

  // --------------------------------------------------
  // ON CONNECT VALIDATION
  // --------------------------------------------------
  const onConnect = useCallback(
    (params) => {
      const isValid = validateConnection(params, nodes, edges);
      if (!isValid) return;

      setEdges((eds) =>
        addEdge(
          {
            ...params,
            type: "custom",
            animated: true,
            style: {
              stroke: "#2563eb",
              strokeWidth: 2,
              strokeLinecap: "round",
            },
          },
          eds
        )
      );
    },
    [nodes, edges, setEdges]
  );

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------
  return (
    <Box
      sx={{
        height: "100%",
        width: "100%",
        bgcolor: "#fafafa",
        position: "relative",
        boxShadow: "inset 0 0 12px rgba(0,0,0,0.05)",
      }}
      ref={reactFlowWrapper}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onConnect={onConnect}
        fitView
        snapToGrid
        snapGrid={[15, 15]}
        minZoom={0.5}
        maxZoom={1.8}
        style={{ background: "#e9f8f4ff" }}
      >
        <Background
          variant="dots"
          color="#6d9c82ff"
          gap={22}
          size={2}
        />

        {/* Floating Zoom Toolbar */}
        <Box
          sx={{
            position: "absolute",
            bottom: 20,
            right: 20,
            display: "flex",
            flexDirection: "column",
            gap: 1,
            zIndex: 10,
          }}
        >
          <Box onClick={() => fitView({ padding: 0.3 })} sx={toolbarButton}>
            ⤢
          </Box>

          <Box onClick={() => zoomIn()} sx={toolbarButton}>
            ＋
          </Box>

          <Box onClick={() => zoomOut()} sx={toolbarButton}>
            −
          </Box>
        </Box>
      </ReactFlow>
    </Box>
  );
}

// --------------------------------------------------
// Provider wrapper
// --------------------------------------------------
export default function Canvas() {
  return (
    <ReactFlowProvider>
      <CanvasInner />
    </ReactFlowProvider>
  );
}
