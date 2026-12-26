# rekala: {"kind":"2d","description":"A row of cue lights.","parameters":[{"id":"lit","label":"Lights on","kind":"integer","min":0,"max":8,"default":3}]}
from PIL import Image, ImageDraw


def draw(width, height, time, params):
    image = Image.new("RGBA", (width, height))
    pen = ImageDraw.Draw(image)
    radius = min(width / 24, height / 4)
    y = height / 2
    for i in range(8):
        x = width * (i + 0.5) / 8
        color = "#8EE9DC" if i < params["lit"] else "#424956"
        pen.ellipse((x-radius, y-radius, x+radius, y+radius), fill=color)
    return image
