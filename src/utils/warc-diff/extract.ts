export interface WARCMetadata {
  warcType: string;
  warcDate: string;
  recordId: string;
  contentLength: number;
  targetUri: string;
  ipAddress: string;
  protocol: string;
  payloadDigest: string;
}

export interface WARCSnapshot {
  metadata: WARCMetadata;
  html: string;
  timestamp: Date;
}

export function extractWARCContent(warcContent: string): WARCSnapshot {
  const lines = warcContent.split('\n');

  // Find HTML
  let htmlStartIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line && (line.trim().startsWith('<!DOCTYPE') || line.trim().startsWith('<html'))) {
      htmlStartIndex = i;
      break;
    }
  }

  if (htmlStartIndex === -1) {
    throw new Error('No html');
  }

  const metadata = parseWARCMetadata(lines.slice(0, 17));

  const html = lines.slice(htmlStartIndex).join('\n');

  const timestamp = new Date(metadata.warcDate);

  return {
    metadata,
    html,
    timestamp,
  };
}

function parseWARCMetadata(lines: string[]): WARCMetadata {
  const metadata: Partial<WARCMetadata> = {};

  for (const line of lines) {
    const [key, ...valueParts] = line.split(': ');
    const value = valueParts.join(': ').trim();

    switch (key) {
      case 'WARC-Type':
        metadata.warcType = value;
        break;
      case 'WARC-Date':
        metadata.warcDate = value;
        break;
      case 'WARC-Record-ID':
        metadata.recordId = value;
        break;
      case 'Content-Length':
        metadata.contentLength = parseInt(value, 10);
        break;
      case 'WARC-Target-URI':
        metadata.targetUri = value;
        break;
      case 'WARC-IP-Address':
        metadata.ipAddress = value;
        break;
      case 'WARC-Protocol':
        if (!metadata.protocol) {
          metadata.protocol = value;
        } else {
          metadata.protocol += `, ${value}`;
        }
        break;
      case 'WARC-Payload-Digest':
        metadata.payloadDigest = value;
        break;
    }
  }

  return metadata as WARCMetadata;
}
