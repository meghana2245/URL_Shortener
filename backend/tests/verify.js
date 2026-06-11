const { spawn } = require('child_process');
const assert = require('assert');
const mongoose = require('mongoose');
const base62 = require('../utils/base62');

// Dynamic local URL for the test server
const TEST_PORT = 3005;
const BASE_URL = `http://127.0.0.1:${TEST_PORT}`;
const TEST_MONGO_URI = 'mongodb://127.0.0.1:27017/codealpha_url_shortener_test';

async function runTests() {
  console.log('==================================================');
  console.log('   STARTING CODEALPHA URL SHORTENER API TESTS    ');
  console.log('==================================================');

  // 1. Connect to local test MongoDB and clear it to ensure repeatable runs
  try {
    await mongoose.connect(TEST_MONGO_URI);
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    console.log('[SUCCESS] Cleaned and dropped test database');
  } catch (dbError) {
    console.error('[WARNING] Could not prepare clean database. Ensure MongoDB is running localy.', dbError.message);
  }

  // 2. Spawn express server using standard environment variables override
  const env = { 
    ...process.env, 
    PORT: TEST_PORT.toString(), 
    MONGO_URI: TEST_MONGO_URI,
    BASE_URL: BASE_URL
  };
  
  const serverProcess = spawn('node', ['server.js'], { env });

  serverProcess.stdout.on('data', (data) => {
    console.log(`[SERVER_OUT]: ${data.toString().trim()}`);
  });

  serverProcess.stderr.on('data', (data) => {
    console.error(`[SERVER_ERR]: ${data.toString().trim()}`);
  });

  // Wait for the MongoDB connection and Express initialization
  await new Promise((resolve) => setTimeout(resolve, 2500));

  try {
    // Test Case 1: POST /api/shorten - Valid URL
    console.log('\n--> Executing Test Case 1: Shorten valid URL');
    const res1 = await fetch(`${BASE_URL}/api/shorten`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ longUrl: 'https://google.com' })
    });
    assert.strictEqual(res1.status, 201, 'Expected status 201 for first shorten');
    const data1 = await res1.json();
    assert.strictEqual(data1.originalUrl, 'https://google.com');
    assert.ok(typeof data1.urlId === 'number', 'urlId must be a number');
    
    // Store the dynamically generated values to assert against in subsequent tests
    const firstUrlId = data1.urlId;
    const firstShortCode = data1.shortCode;
    
    assert.strictEqual(data1.shortCode, base62.encode(firstUrlId));
    assert.strictEqual(data1.shortUrl, `${BASE_URL}/${firstShortCode}`);
    console.log('[PASS] Valid URL shorten is correct');

    // Test Case 2: POST /api/shorten - Duplicate URL (Should return 200 and existing record)
    console.log('\n--> Executing Test Case 2: Shorten duplicate URL');
    const res2 = await fetch(`${BASE_URL}/api/shorten`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ longUrl: 'https://google.com' })
    });
    assert.strictEqual(res2.status, 200, 'Expected status 200 for existing URL record');
    const data2 = await res2.json();
    assert.strictEqual(data2.originalUrl, 'https://google.com');
    assert.strictEqual(data2.urlId, firstUrlId);
    assert.strictEqual(data2.shortCode, firstShortCode);
    assert.strictEqual(data2.shortUrl, `${BASE_URL}/${firstShortCode}`);
    console.log('[PASS] Duplicate URL check matches existing record');

    // Test Case 3: POST /api/shorten - Second Valid URL (Counter increment check)
    console.log('\n--> Executing Test Case 3: Shorten second unique URL');
    const res3 = await fetch(`${BASE_URL}/api/shorten`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ longUrl: 'https://github.com' })
    });
    assert.strictEqual(res3.status, 201, 'Expected status 201 for second shorten');
    const data3 = await res3.json();
    assert.strictEqual(data3.originalUrl, 'https://github.com');
    
    const expectedSecondId = firstUrlId + 1;
    const expectedSecondCode = base62.encode(expectedSecondId);
    
    assert.strictEqual(data3.urlId, expectedSecondId);
    assert.strictEqual(data3.shortCode, expectedSecondCode);
    assert.strictEqual(data3.shortUrl, `${BASE_URL}/${expectedSecondCode}`);
    console.log('[PASS] Second URL successfully incremented sequence');

    // Test Case 4: POST /api/shorten - Invalid URL schema validation
    console.log('\n--> Executing Test Case 4: Shorten invalid URL input');
    const res4 = await fetch(`${BASE_URL}/api/shorten`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ longUrl: 'not-a-valid-scheme://example.com' })
    });
    assert.strictEqual(res4.status, 400, 'Expected status 400 for bad URL schema');
    const data4 = await res4.json();
    assert.ok(data4.error);
    console.log('[PASS] Invalid URL schema rejected correctly');

    // Test Case 5: GET /:shortCode - Redirect behaviour
    console.log('\n--> Executing Test Case 5: Redirection path from shortCode');
    const res5 = await fetch(`${BASE_URL}/${firstShortCode}`, {
      redirect: 'manual' // Inspect redirection headers instead of following it
    });
    assert.strictEqual(res5.status, 301, 'Expected redirect HTTP 301 code');
    assert.strictEqual(res5.headers.get('location'), 'https://google.com');
    console.log('[PASS] Redirection resolved to target original URL');

    // Test Case 6: GET /:shortCode - Non-existent shortCode 404 response
    console.log('\n--> Executing Test Case 6: Request non-existent shortcode');
    const res6 = await fetch(`${BASE_URL}/nonexistent`);
    assert.strictEqual(res6.status, 404, 'Expected status 404 for unmapped shortcode');
    const data6 = await res6.json();
    assert.ok(data6.error);
    console.log('[PASS] Unmapped shortCode correctly returned 404');

    console.log('\n==================================================');
    console.log('   ALL INTEGRATION TEST CASES COMPLETED SUCCESS    ');
    console.log('==================================================');

  } catch (assertionError) {
    console.error('\n[FAIL] Test assertion failed:', assertionError);
    process.exitCode = 1;
  } finally {
    console.log('Shutting down local Express server...');
    serverProcess.kill('SIGINT');
  }
}

runTests();
