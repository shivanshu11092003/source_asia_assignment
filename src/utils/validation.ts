const MAX_URLS_PER_REQUEST = 20;
const MAX_URL_LENGTH = 2048;

export function validateUrls(urls: any[] | undefined): string[] {
  if (!urls) return [];
  if (!Array.isArray(urls)) throw new Error('URLs must be an array');
  if (urls.length > MAX_URLS_PER_REQUEST) throw new Error(`Maximum ${MAX_URLS_PER_REQUEST} URLs allowed per request`);
  
  for (const urlStr of urls) {
    if (typeof urlStr !== 'string') throw new Error('URL must be a string');
    if (urlStr.length > MAX_URL_LENGTH) throw new Error(`URL length exceeds maximum of ${MAX_URL_LENGTH} characters`);
    
    try {
      const parsedUrl = new URL(urlStr);
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        throw new Error('URL protocol must be http:// or https://');
      }
    } catch (e) {
      throw new Error(`Invalid URL format: ${urlStr}`);
    }
  }
  return urls;
}
