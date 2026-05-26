import { Tool } from "../core/tool";
import * as zlib from 'zlib';
import * as fs from 'fs';

class MemoryCompressionPlugin extends Tool {
  help = 'Compress and retrieve memory data for cold start recovery using zlib';

  async compress(data: string): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      zlib.gzip(data, (err, buffer) => {
        if (err) {
          reject(err);
        } else {
          resolve(Buffer.from(buffer));
        }
      });
    });
  }

  async decompress(buffer: Buffer): Promise<string> {
    return new Promise((resolve, reject) => {
      zlib.gunzip(buffer, (err, data) => {
        if (err) {
          reject(err);
        } else {
          resolve(data.toString());
        }
      });
    });
  }

  async compressionTest() {
    const mockSession = ['data', 'more data', 'critical info'];
    const jsonData = JSON.stringify(mockSession);
    const compressed = await this.compress(jsonData);
    const decompressed = await this.decompress(compressed);
    const originalSize = JSON.stringify(mockSession).length;
    const compressedSize = compressed.length;
    const ratio = originalSize / compressedSize;
    return {
      compressed,
      decompressed,
      ratio,
      originalSize,
      compressedSize
    };
  }
}
