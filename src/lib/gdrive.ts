/**
 * Helper utility to convert any Google Drive shareable link into a direct viewable image URL.
 * Uses uc?export=view which works reliably for publicly shared Drive files without auth.
 */
export function formatGoogleDriveUrl(url: string): string {
  if (!url) return '';

  if (!url.includes('drive.google.com')) {
    return url;
  }

  const id = getGDriveFileId(url);
  if (id) {
    return `https://drive.google.com/uc?export=view&id=${id}`;
  }

  return url;
}

/**
 * Extracts the Google Drive file ID from various GDrive URL formats.
 */
export function getGDriveFileId(url: string): string | null {
  if (!url) return null;

  const patterns = [
    /\/file\/d\/([a-zA-Z0-9_-]+)/,
    /[?&]id=([a-zA-Z0-9_-]+)/,
    /\/d\/([a-zA-Z0-9_-]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) return match[1];
  }

  return null;
}

/**
 * Returns a direct viewable image URL for a publicly shared Google Drive file.
 * uc?export=view works without auth cookies unlike lh3.googleusercontent or /thumbnail.
 */
export function getGDriveViewUrl(url: string): string | null {
  const id = getGDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/uc?export=view&id=${id}`;
}

/**
 * Returns a direct download URL for a Google Drive file.
 */
export function getGDriveDownloadUrl(url: string): string {
  const id = getGDriveFileId(url);
  if (!id) return url;
  return `https://drive.google.com/uc?export=download&id=${id}`;
}

/**
 * @deprecated Use getGDriveViewUrl instead — thumbnail API requires auth cookies.
 */
export function getGDriveThumbnailUrl(url: string, _size = 400): string | null {
  return getGDriveViewUrl(url);
}
