from PIL import Image
import sys
from collections import Counter

def process_image(path):
    try:
        img = Image.open(path).convert("RGBA")
        width, height = img.size
        data = list(img.getdata())
        
        # Collect all border pixels
        border_pixels = []
        for x in range(width):
            border_pixels.append(data[x]) # top row
            border_pixels.append(data[(height-1)*width + x]) # bottom row
        for y in range(height):
            border_pixels.append(data[y*width]) # left col
            border_pixels.append(data[y*width + width - 1]) # right col
            
        # Ignore fully transparent pixels in border when calculating most common
        solid_borders = [p for p in border_pixels if p[3] > 0]
        
        if not solid_borders:
            print(f"Skipping {path}, border is already transparent.")
            return

        # Find the most common color on the border
        bg_color = Counter(solid_borders).most_common(1)[0][0]
        print(f"Detected background color for {path}: {bg_color}")
        
        new_data = []
        for item in data:
            if item[3] == 0:
                 new_data.append(item)
                 continue
                 
            # color difference
            diff = abs(item[0] - bg_color[0]) + abs(item[1] - bg_color[1]) + abs(item[2] - bg_color[2])
            if diff < 100: # wide tolerance for jpeg artifacts
                new_data.append((item[0], item[1], item[2], 0))
            else:
                new_data.append(item)
                
        img.putdata(new_data)
        img.save(path, "PNG")
        print(f"Successfully processed {path}")
    except Exception as e:
        print(f"Error processing {path}: {e}")

if __name__ == "__main__":
    for i in range(1, len(sys.argv)):
         process_image(sys.argv[i])
