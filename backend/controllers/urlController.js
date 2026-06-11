const { Url, Counter } = require('../models/Url');
const base62 = require('../utils/base62');

/**
 * Helper to resolve the base URL dynamically or from environment configuration.
 */
const getBaseUrl = (req) => {
  return process.env.BASE_URL ? process.env.BASE_URL.replace(/\/$/, '') : `${req.protocol}://${req.get('host')}`;
};

/**
 * Handles shortening of a long URL.
 */
async function shortenUrl(req, res) {
  try {
    const { longUrl } = req.body;

    if (!longUrl) {
      return res.status(400).json({ error: 'longUrl is required in the request body' });
    }

    // 1. Validate the URL structure and protocol
    try {
      const parsedUrl = new URL(longUrl);
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        return res.status(400).json({ error: 'Invalid URL. Only HTTP and HTTPS protocols are supported' });
      }
    } catch (e) {
      return res.status(400).json({ error: 'Invalid URL string format' });
    }

    // 2. Check if the original URL already exists
    const existingRecord = await Url.findOne({ originalUrl: longUrl });
    if (existingRecord) {
      const base = getBaseUrl(req);
      const shortUrl = `${base}/${existingRecord.shortCode}`;
      return res.status(200).json({
        originalUrl: existingRecord.originalUrl,
        urlId: existingRecord.urlId,
        shortCode: existingRecord.shortCode,
        shortUrl
      });
    }

    // 3. Initialize counter if it doesn't exist, then increment
    let counter = await Counter.findOne({ _id: 'urlId' });
    
    if (!counter) {
      await Counter.create({ _id: 'urlId', seq: 9999 });
    }
    
    counter = await Counter.findOneAndUpdate(
      { _id: 'urlId' },
      { $inc: { seq: 1 } },
      { new: true }
    );

    const urlId = counter.seq;

    // 4. Encode base-10 ID to base-62 shortCode
    const shortCode = base62.encode(urlId);

    // 5. Save the new URL mapping record
    const newRecord = new Url({
      originalUrl: longUrl,
      urlId,
      shortCode
    });

    await newRecord.save();

    // 6. Dynamically build short URL and respond
    const base = getBaseUrl(req);
    const shortUrl = `${base}/${shortCode}`;
    return res.status(201).json({
      originalUrl: newRecord.originalUrl,
      urlId: newRecord.urlId,
      shortCode: newRecord.shortCode,
      shortUrl
    });

  } catch (error) {
    console.error('Error in shortenUrl:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

/**
 * Handles redirection from shortCode to originalUrl.
 */
async function redirectToOriginal(req, res) {
  try {
    const { shortCode } = req.params;

    if (!shortCode) {
      return res.status(400).json({ error: 'Shortcode parameter is required' });
    }

    // 1. Decode shortCode to base-10 urlId
    let urlId;
    try {
      urlId = base62.decode(shortCode);
    } catch (decodingError) {
      // If decoding fails due to invalid characters, it naturally cannot exist
      return res.status(404).json({ error: 'Short URL not found' });
    }

    // 2. Query MongoDB by the unique urlId
    const record = await Url.findOne({ urlId });
    if (!record) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    // 3. Perform 301/302 Redirect to originalUrl
    return res.redirect(301, record.originalUrl);

  } catch (error) {
    console.error('Error in redirectToOriginal:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = {
  shortenUrl,
  redirectToOriginal
};
