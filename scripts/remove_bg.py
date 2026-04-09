from PIL import Image
import sys

def remove_bg(path):
    try:
        img = Image.open(path).convert("RGBA")
        data = img.getdata()
        bg_color = data[0] # assuming top-left is background
        print(f"Background color detected for {path}: {bg_color}")
        
        new_data = []
        for item in data:
            # Check difference from top-left pixel color
            if abs(item[0]-bg_color[0]) + abs(item[1]-bg_color[1]) + abs(item[2]-bg_color[2]) < 50:
                new_data.append((item[0], item[1], item[2], 0))
            else:
                new_data.append(item)
                
        img.putdata(new_data)
        img.save(path, "PNG")
        print("Successfully made background transparent for", path)
    except Exception as e:
        print("Error processing", path, e)

if __name__ == "__main__":
    if len(sys.argv) > 1:
        remove_bg(sys.argv[1])
        remove_bg(sys.argv[2])
