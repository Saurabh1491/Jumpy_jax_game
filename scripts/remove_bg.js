import Jimp from 'jimp';

async function removeBackground(imagePath) {
  try {
    const image = await Jimp.read(imagePath);
    console.log(`Successfully read ${imagePath}`);
    
    // Get the color of the top-left pixel (0,0) as the background color
    const bgColor = image.getPixelColor(0, 0);
    const bgRgba = Jimp.intToRGBA(bgColor);
    console.log(`Background color for ${imagePath} is RGBA(${bgRgba.r}, ${bgRgba.g}, ${bgRgba.b}, ${bgRgba.a})`);
    
    // Iterate over all pixels
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const r = this.bitmap.data[idx + 0];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      
      // Calculate a color difference to handle slight variations (tolerance)
      const diff = Math.abs(r - bgRgba.r) + Math.abs(g - bgRgba.g) + Math.abs(b - bgRgba.b);
      
      if (diff < 30) {
        // Set alpha to 0 (transparent)
        this.bitmap.data[idx + 3] = 0;
      }
    });

    await image.writeAsync(imagePath);
    console.log(`Saved transparent image to ${imagePath}`);
  } catch (error) {
    console.error(`Error processing ${imagePath}:`, error);
  }
}

async function main() {
  await removeBackground('public/assets/images/characters/mario_left.png');
  await removeBackground('public/assets/images/characters/mario_right.png');
}

main();
