// Batch Transmission Module
//For optimizing scoring-to-cold-start data transfer
class BatchTransmitter {
    constructor(coldStartSystem, batchSize = 50, intervalMs = 5000) {
        this.coldStartSystem = coldStartSystem;
        this.batchSize = batchSize;
        this.intervalMs = intervalMs;
        this.batch = [];
    }
    addFragment(fragment) {
        this.batch.push(fragment);
        if (this.batch.length >= this.batchSize) {
            this.flush();
        }
    }
    start() {
        this.intervalId = setInterval(() => this.flush(), this.intervalMs);
    }
    stop() {
        clearInterval(this.intervalId);
        this.flush();
    }
    flush() {
        if (this.batch.length > 0) {
            this.coldStartSystem.receiveSeeds(this.batch);
            this.batch = [];
        }
    }
}
export { BatchTransmitter };
