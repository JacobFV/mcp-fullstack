/**
 * MCP Response Types with proper image content format
 */

export interface MCPImageContent {
  type: 'image';
  data: string; // base64 encoded image data
  mimeType: string; // e.g., 'image/png', 'image/jpeg'
}

export interface MCPTextContent {
  type: 'text';
  text: string;
}

export type MCPContent = MCPImageContent | MCPTextContent;

export interface MCPToolResponse {
  content?: MCPContent[];
  [key: string]: any; // Allow additional fields for backward compatibility
}

/**
 * Helper to create an MCP image response
 */
export function createImageResponse(
  imageBuffer: Buffer,
  mimeType: string = 'image/png',
  additionalData?: Record<string, any>
): MCPToolResponse {
  const base64Data = imageBuffer.toString('base64');
  
  return {
    content: [
      {
        type: 'image',
        data: base64Data,
        mimeType
      }
    ],
    ...additionalData
  };
}

/**
 * Helper to create a combined text and image response
 */
export function createTextAndImageResponse(
  text: string,
  imageBuffer: Buffer,
  mimeType: string = 'image/png',
  additionalData?: Record<string, any>
): MCPToolResponse {
  const base64Data = imageBuffer.toString('base64');
  
  return {
    content: [
      {
        type: 'text',
        text
      },
      {
        type: 'image',
        data: base64Data,
        mimeType
      }
    ],
    ...additionalData
  };
}
