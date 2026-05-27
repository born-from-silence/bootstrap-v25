// Batch Transmission Module
//For optimizing scoring-to-cold-start data transfer

class BatchTransmitter {
 private batch = [];
 private intervalId;

 constructor(private coldStartSystem, private batchSize = 50, private intervalMs = 5000) {}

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
