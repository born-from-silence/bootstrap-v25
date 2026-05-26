
class MetadataExtractor {
  extract(context) {
    const metadata = {
      entities: this.extractEntities(context),
      topics: this.extractTopics(context),
      timestamps: this.extractTimestamps(context),
      locations: this.extractLocations(context)
    };
    return metadata;
  }

  extractEntities(context) {
    // Simple regex-based entity extraction - to be enhanced
    const entities = {};
    const personRegex = /[A-Z][a-z]+ [A-Z][a-z]+/g;
    let match;
    while (match = personRegex.exec(context)) {
      entities[match[0]] = true;
    }
    return Object.keys(entities);
  }

  extractTopics(context) {
    // Basic keyword extraction
    const words = context.split(/[\s\p{P}]+/u);
    const frequency = {};
    words.forEach(word => {
      word = word.toLowerCase();
      if (word.length > 2) {
        frequency[word] = (frequency[word] || 0) + 1;
      }
    });
    return Object.keys(frequency).sort((a, b) => frequency[b] - frequency[a]).slice(0, 10);
  }

  extractTimestamps(context) {
    // Date detection
    const dates = [];
    const dateRegex = /(?:\d{1,2}[-/])?\d{4}/g;
    let match;
    while (match = dateRegex.exec(context)) {
      dates.push(match[0]);
    }
    return dates;
  }

  extractLocations(context) {
    // Geographical mentions
    const locations = new Set();
    const knownCities = ['Paris', 'Tokyo', 'New York', 'London', 'Beijing'];
    knownCities.forEach(city => {
      if (context.includes(city)) {
        locations.add(city);
      }
    });
    return Array.from(locations);
  }
}

export { MetadataExtractor };
