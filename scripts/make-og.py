"""Draw the social preview and the home-screen icon. No photographs."""

from PIL import Image, ImageDraw, ImageFont

cream = (243, 239, 230)
navy = (26, 39, 68)
teal = (14, 92, 86)
paper = (255, 252, 248)


def font(size: int):
    for path in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf",
    ):
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


def social() -> None:
    image = Image.new("RGB", (1200, 630), cream)
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, 18, 630), fill=teal)
    draw.rounded_rectangle((72, 70, 156, 154), radius=8, fill=teal)
    draw.text((88, 168), "Legacy Tech Rescue", font=font(64), fill=navy)
    draw.text((88, 270), "We keep your old systems running and safe.", font=font(36), fill=navy)
    draw.text((88, 360), "Remotely or on site, at fixed prices.", font=font(28), fill=teal)
    draw.text((88, 520), "UK support for the technology other people have retired.", font=font(22), fill=navy)
    image.save("public/og.png", optimize=True)


def icon() -> None:
    image = Image.new("RGB", (180, 180), teal)
    draw = ImageDraw.Draw(image)
    draw.polygon([(90, 28), (146, 52), (146, 108), (90, 152), (34, 108), (34, 52)], outline=paper)
    draw.line((90, 52, 90, 140), fill=paper, width=4)
    image.save("public/apple-touch-icon.png", optimize=True)


if __name__ == "__main__":
    social()
    icon()
