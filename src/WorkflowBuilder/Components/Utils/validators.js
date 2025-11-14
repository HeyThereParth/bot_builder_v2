export const validateConnection = (connection, nodes, edges) => {
  const { source, target, sourceHandle } = connection;

  const sourceNode = nodes.find((n) => n.id === source);
  const targetNode = nodes.find((n) => n.id === target);

  if (!sourceNode || !targetNode) return false;

  // -----------------------------
  // RULE 1 — Cannot connect INTO a trigger
  // -----------------------------
  if (targetNode.type.startsWith("trigger-")) {
    alert("You cannot connect into a Trigger node.");
    return false;
  }

  // -----------------------------
  // RULE 2 — A node can't connect to itself
  // -----------------------------
  if (source === target) {
    alert("Cannot connect a node to itself.");
    return false;
  }

  // -----------------------------
  // RULE 3 — Each node should have only ONE input
  // (conditions will be handled separately)
  // -----------------------------
  const incoming = edges.filter((e) => e.target === target);

  // Conditions can have only one input
  if (targetNode.type.startsWith("condition-") && incoming.length >= 1) {
    alert("Condition nodes can only have ONE input.");
    return false;
  }

  // Normal nodes can have only one input
  if (
    !targetNode.type.startsWith("condition-") &&
    incoming.length >= 1
  ) {
    alert("This node already has an incoming connection.");
    return false;
  }

  // -----------------------------
  // RULE 4 — One-to-one output for normal nodes
  // -----------------------------
  const outgoing = edges.filter((e) => e.source === source);

  // Condition nodes allow multiple outputs (true/false) — but per handle
  if (!sourceNode.type.startsWith("condition-") && outgoing.length >= 1) {
    alert("This node already connects to another step.");
    return false;
  }

  // -----------------------------
  // RULE 5 — Condition TRUE/FALSE branch validation
  // -----------------------------
  if (sourceNode.type.startsWith("condition-")) {
    const branchAlreadyUsed = edges.some(
      (e) =>
        e.source === source &&
        e.sourceHandle === sourceHandle
    );

    if (branchAlreadyUsed) {
      alert(`This condition branch (${sourceHandle}) already has a connection.`);
      return false;
    }
  }

  return true;
};
