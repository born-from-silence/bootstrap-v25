import { MemoryPruningManager } from './memory_pruning';
import { SessionHandoffManager } from './session_handoff';
import { createBaseContext } from '@test/utils';
export class MemoryManager {
    constructor() {
        this.pruningManager = new MemoryPruningManager();
        this.context = createBaseContext(); // Initial context
    }
    addMessage(newMessage) {
        // Apply pruning policies
        const shouldRetain = this.pruningManager.shouldRetainMessage(newMessage, this.context);
        if (shouldRetain) {
            // Update context with new message
            this.context.messages.push(newMessage);
        }
        else {
            // Archive or forget message
        }
        // Save updated state
        SessionHandoffManager.saveSessionState({ messages: this.context.messages, context: this.context });
    }
    initializeFromPreviousSession() {
        // Load previous session state
        const previousState = SessionHandoffManager.loadSessionState();
        // Rehydrate memory context
        if (previousState) {
            this.context.messages = previousState.messages || [];
            this.context.metadata = previousState.context || {};
        }
        else {
            // Initialize with default empty context
            this.context = createBaseContext();
        }
    }
}
