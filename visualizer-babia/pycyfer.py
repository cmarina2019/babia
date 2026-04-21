import os
import json

def analyze_project(path):
    city = []
    x = -10

    for file in os.listdir(path):
        if file.endswith(".py"):
            full = os.path.join(path, file)

            with open(full, "r", encoding="utf-8") as f:
                loc = len(f.readlines())

            city.append({
                "name": file,
                "loc": loc,
                "x": x,
                "y": loc / 20,
                "z": -5
            })

            x += 3

    return city

if __name__ == "__main__":
    import sys
    print(json.dumps(analyze_project(sys.argv[1])))