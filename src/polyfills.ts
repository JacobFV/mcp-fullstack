/**
 * Polyfills for Node.js 19.x compatibility
 */

// Polyfill for File API (not available in Node.js < 20)
if (typeof globalThis.File === 'undefined') {
  class File extends Blob {
    name: string;
    lastModified: number;
    
    constructor(chunks: any[], name: string, options?: any) {
      super(chunks, options);
      this.name = name;
      this.lastModified = options?.lastModified || Date.now();
    }
  }
  
  (globalThis as any).File = File;
}

// Polyfill for Blob if needed
if (typeof globalThis.Blob === 'undefined') {
  const { Blob } = require('buffer');
  (globalThis as any).Blob = Blob;
}

export {};
