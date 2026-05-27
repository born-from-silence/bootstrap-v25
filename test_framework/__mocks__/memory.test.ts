// Mock memory module for testing

class MockMemory {
  constructor() {
    this.storage = []
  }

  save(item) {
    this.storage.push(item)
  }

  get() {
    return this.storage
  }
}

export { MockMemory }
