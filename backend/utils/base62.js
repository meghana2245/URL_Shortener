const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const BASE = ALPHABET.length;

/**
 * Encodes a base-10 integer into a base-62 string.
 * @param {number} id - The base-10 integer to encode.
 * @returns {string} The base-62 encoded string.
 */
function encode(id) {
  if (typeof id !== 'number' || isNaN(id) || id < 0) {
    throw new Error('Input must be a non-negative integer');
  }
  
  if (id === 0) {
    return ALPHABET[0];
  }

  let encoded = '';
  let num = id;
  
  while (num > 0) {
    const remainder = num % BASE;
    encoded = ALPHABET[remainder] + encoded;
    num = Math.floor(num / BASE);
  }
  
  return encoded;
}

/**
 * Decodes a base-62 string into a base-10 integer.
 * @param {string} str - The base-62 string to decode.
 * @returns {number} The decoded base-10 integer.
 */
function decode(str) {
  if (typeof str !== 'string' || str.length === 0) {
    throw new Error('Input must be a non-empty string');
  }

  let decoded = 0;
  
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    const index = ALPHABET.indexOf(char);
    
    if (index === -1) {
      throw new Error(`Invalid character "${char}" in Base62 string`);
    }
    
    decoded = decoded * BASE + index;
  }
  
  return decoded;
}

module.exports = {
  encode,
  decode
};
