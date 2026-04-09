from PIL import Image
import sys
from collections import Counter

def process_image(path):
    try:
        img = Image.open(path).convert("RGBA")
        data = list(img.getdata())
        
        # Collect all pixels that are NOT fully transparent to find the most common color
        solid_pixels = [p for p in data if p[3] > 0]
        
        # Of the solid pixels, we assume the background is still the most common color
        # IF it takes up a huge chunk of the image.
        if not solid_pixels:
            return
            
        most_common = Counter(solid_pixels).most_common(5)
        # We look for a grayish/brownish tone that might be the background
        bg_color = None
        for color, count in most_common:
            # gray/brownish colors usually have R, G, B close to each other 
            # and count > 10% of image
            if count > len(data) * 0.05:
                # Is it roughly grayish?
                if abs(color[0]-color[1]) < 30 and abs(color[1]-color[2]) < 30:
                    bg_color = color
                    break
        
        if not bg_color:
            print(f"No clear background color found for {path}")
            return
            
        print(f"Detected background color for {path}: {bg_color}")
        
        new_data = []
        for item in data:
            if item[3] == 0:
                 new_data.append(item)
                 continue
                 
            diff = abs(item[0] - bg_color[0]) + abs(item[1] - bg_color[1]) + abs(item[2] - bg_color[2])
            if diff < 100: # wide tolerance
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
