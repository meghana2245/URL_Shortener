const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

/**
 * Calls the POST /api/shorten endpoint of the Express backend.
 * @param {string} longUrl - The URL provided by the user.
 * @returns {Promise<Object>} The shortened URL data containing originalUrl, urlId, shortCode, and shortUrl.
 */
export async function shortenUrl(longUrl) {
  const response = await fetch(`${API_BASE_URL}/api/shorten`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ longUrl })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Failed to shorten the URL.');
  }

  return data;
}
