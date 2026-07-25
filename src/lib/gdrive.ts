/**
 * Helper utility to convert any Google Drive shareable link into a direct viewable image URL.
 */
export function formatGoogleDriveUrl(url: string): string {
  if (!url) return '';
  
  // If it's already an HTTP URL not from Google Drive, return as is (e.g. Unsplash or direct image)
  if (!url.includes('drive.google.com')) {
    return url;
  }

  // Regex patterns to match Google Drive file IDs
  const idPatterns = [
    /\/file\/d\/([a-zA-Z0-9_-]+)/,
    /id=([a-zA-Z0-9_-]+)/,
    /\/d\/([a-zA-Z0-9_-]+)/,
  ];

  for (const pattern of idPatterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      const fileId = match[1];
      // Googleusercontent format is very reliable for direct image rendering
      return `https://lh3.googleusercontent.com/d/${fileId}`;
    }
  }

  return url;
}
