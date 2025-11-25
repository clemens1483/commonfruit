export function normalizeHTML(html: string): string {
  let normalized = html;

  // remove script
  normalized = normalized.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  
  // remove style
  normalized = normalized.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');

  // remove link tags
  normalized = normalized.replace(/<link\b[^>]*>/gi, '');

  // remove attributes from tags
  normalized = normalized.replace(/<(\w+)\b[^>]*>/g, '<$1>');

  return normalized;
}