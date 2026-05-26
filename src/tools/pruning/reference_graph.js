
class ReferenceGraph {
 constructor() {
 this.nodes = {} // { [key]: { content: string, references: string[] } }
 this.edges = [] // { source: string, target: string }
 this.visited = {}
 }

 addNode(content, references=[]) {
 const id = uuidv4()
 this.nodes[id] = { content, references }
 references.forEach(ref => {
 if (!this.nodes[ref]) {
 this.nodes[ref] = { content: `[Unresolved reference: ${ref}]`, references: [] }
 }
 this.edges.push({ source: id, target: ref })
 })
 return id
 }

 getConnectedComponents() {
 const components = []
 this.visited = {}
 for (const node in this.nodes) {
 if (!this.visited[node]) {
 const stack = [node]
 const component = []
 while (stack.length) {
 const current = stack.pop()
 if (!this.visited[current]) {
 this.visited[current] = true
 component.push(current)
 this.edges.forEach(edge => {
 if (edge.source === current && !this.visited[edge.target]) {
 stack.push(edge.target)
 }
 })
 }
 }
 components.push(component)
 }

 return components
 }

 calculateCentrality() {
 const centrality = {}
 for (const node in this.nodes) centrality[node] = 0

 this.edges.forEach(edge => {
 centrality[edge.target] += 1 // Simple in-degree centrality
 })

 return centrality
 }
}

module.exports = { ReferenceGraph }
