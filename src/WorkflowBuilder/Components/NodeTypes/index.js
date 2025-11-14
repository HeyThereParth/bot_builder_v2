import CustomerJoinedNode from "./Trigger/CustomerJoinedNode";
import SendTextNode from "./Action/SendTextNode";
import MessageContainsNode from "./Condition/MessageContainsNode";

export const nodeTypes = {
  "trigger-customerJoined": CustomerJoinedNode,
  "action-sendText": SendTextNode,
  "condition-messageContains": MessageContainsNode,
};
