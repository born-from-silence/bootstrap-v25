describe('Memory Compression Plugin', () => {
  it('should compress and decompress data with zlib', async () => {
    const plugin = new MemoryCompressionPlugin();
    const result = await plugin.compressionTest();
    const originalData = JSON.stringify(['data', 'more data', 'critical info']);
    
    // Verify compression ratio is better than 1:4
    expect(result.ratio).toBeGreaterThanOrEqual(0.25);
    
    // Verify decompression recovers original data structure
    const recoveredData = JSON.parse(result.decompressed);
    expect(recoveredData).toEqual(['data', 'more data', 'critical info']);
    
    // Verify compression actually reduces size
    expect(result.compressedSize).toBeLessThan(result.originalSize);
  });
});
