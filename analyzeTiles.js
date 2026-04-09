import jimp from "jimp";

async function analyze() {
    console.log("Loading ground.png...");
    const image = await jimp.read("public/assets/images/ground.png");
    const width = image.bitmap.width;
    const height = image.bitmap.height;
    
    const cols = 8;
    const rows = 8;
    const tileW = width / cols;
    const tileH = height / rows;
    
    console.log(`Image size: ${width}x${height}, Tile size: ${tileW}x${tileH}`);

    let table = "";
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            let totalR = 0, totalG = 0, totalB = 0;
            let pixels = 0;
            for (let y = Math.floor(r * tileH + tileH * 0.3); y < Math.floor((r+1) * tileH - tileH * 0.3); y++) {
                for (let x = Math.floor(c * tileW + tileW * 0.3); x < Math.floor((c+1) * tileW - tileW * 0.3); x++) {
                    const idx = (width * y + x) << 2;
                    totalR += image.bitmap.data[idx + 0];
                    totalG += image.bitmap.data[idx + 1];
                    totalB += image.bitmap.data[idx + 2];
                    pixels++;
                }
            }
            const avgR = totalR / pixels;
            const avgG = totalG / pixels;
            const avgB = totalB / pixels;
            
            let label = "???";
            if (avgG > avgR && avgG > avgB) label = "[GRASS]";
            else if (avgR > avgG && avgG > avgB) label = "[DIRT ]";
            else if (avgR < 50 && avgG < 50 && avgB < 50) label = "[EMPTY]";
            else label = "[OTHER]";

            table += `${label} `;
        }
        table += "\n";
    }
    
    console.log(table);
}

analyze().catch(console.error);
