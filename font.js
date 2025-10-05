const fs = require('fs');
const path = require('path');

/**
 * Generates a .js file with base64 chunks for a TTF font.
 * Reads the TTF file, converts to base64, splits into chunks,
 * and outputs a module with an array and a getter function.
 *
 * @param {string} inputPath - Path to the .ttf file (e.g., './public/Vazirmatn-Regular.ttf')
 * @param {string} outputPath - Path for the output .js file (e.g., './constants/Vazirmatn-Regular.js')
 * @param {number} [chunkSize=4000] - Max chars per chunk (adjust for file size; 2000-5000 works well)
 * @param {string} [fontName='Font'] - Name for the getter function (e.g., 'getVazirRegularBase64')
 * @returns {void} - Writes the file synchronously; throws on error
 */
function generateFontChunks(inputPath, outputPath, chunkSize = 4000, fontName = 'getFontBase64') {
  try {
    // Read the TTF file as buffer and convert to base64
    const fontBuffer = fs.readFileSync(inputPath);
    const fullBase64 = fontBuffer.toString('base64');
    console.log(`Font file read: ${fullBase64.length} chars in base64`);

    // Split into chunks
    const chunks = [];
    for (let i = 0; i < fullBase64.length; i += chunkSize) {
      const chunk = fullBase64.slice(i, i + chunkSize);
      chunks.push(`  '${chunk}',`);
    }

    // Generate the JS content
    const jsContent = `// Auto-generated base64 chunks for ${path.basename(inputPath)}
const base64Chunks = [
${chunks.join('\n')}
];

export default function ${fontName}() {
  return base64Chunks.join('');
}
`;

    // Write the .js file
    fs.writeFileSync(outputPath, jsContent, 'utf8');
    console.log(`Generated: ${outputPath} (${chunks.length} chunks)`);
  } catch (error) {
    console.error('Error generating font chunks:', error.message);
    throw error;
  }
}

// Example usage: Run this in a Node script or via npx
generateFontChunks('./public/fonts/Vazirmatn-Regular.ttf', './src/app/constants/Vazirmatn-Regular.js', 4000, 'getVazirRegularBase64');
generateFontChunks('./public/fonts/Vazirmatn-Bold.ttf', './src/app/constants/Vazirmatn-Bold.js', 4000, 'getVazirBoldBase64');
