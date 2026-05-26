// Extended MemoryManager with cold start graph activation
import { SessionGraphActivator } from './memory/session_graph_activator';

class MemoryManager {
  private graphActivator: SessionGraphActivator;
  
  constructor() {
    this.graphActivator = new SessionGraphActivator();
  }
  
  async init() {
    await super.init();
    if (this.isColdStart) {
      console.log('MemoryManager: Activating session graph on cold start');
      await this.graphActivator.activate();
    }
  }
}

// Original MemoryManager class would be here in a real implementation
