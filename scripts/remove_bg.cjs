const Jimp = require('jimp');

async function removeBackground(imagePath) {
  try {
    const image = await Jimp.read(imagePath);
    console.log(`Successfully read ${imagePath}`);
    
    const bgColor = image.getPixelColor(0, 0);
    const bgRgba = Jimp.intToRGBA(bgColor);
    console.log(`Background color for ${imagePath} is RGBA(${bgRgba.r}, ${bgRgba.g}, ${bgRgba.b}, ${bgRgba.a})`);
    
    // Instead of completely keying out one exact color, let's look for anything very close 
    // to the top-left background color
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const r = this.bitmap.data[idx + 0];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      
      const diff = Math.abs(r - bgRgba.r) + Math.abs(g - bgRgba.g) + Math.abs(b - bgRgba.b);
      
      // If it's very close to the background color, make it transparent
      if (diff < 20) {
        this.bitmap.data[idx + 3] = 0; // alpha = 0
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
