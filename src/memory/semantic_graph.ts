if (fromNode && toNode) {
  const timeDiff = toNode.timestamp - fromNode.timestamp
  if (timeDiff > 0) { // toNode is newer
    fromNode.relevance *= 0.7 // Older contradicted node
    toNode.relevance *= 1.1 // Newer contradicting node
  }
}
