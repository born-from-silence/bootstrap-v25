// Conversation Dataset Loader for Memory Validation
import { Graph } from '?/src/core/graph_memory/graph';
export class DatasetLoader {
    static async loadConversationDataset(datasetPath) {
        const fileContents = await this.readFile(datasetPath);
        const conversations = JSON.parse(fileContents);
        const graphConversations = conversations.map(conversation => {
            const graph = new Graph();
            // Build graph structure from conversation turns
            conversation.turns.forEach(turn => {
                const node = graph.addNode(turn.text, turn.tokens);
                turn.references.forEach(ref => {
                    graph.addEdge(node, ref);
                });
            });
            return graph;
        });
        return graphConversations;
    }
    static async readFile(path) {
        // Implementation of file reading logic
        const file = await import(path);
        return file.default;
    }
}
