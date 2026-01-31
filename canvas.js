import { RGBtoGrayscale } from "./dither.js";

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
const scaleSlider = document.getElementById("scaleSlider");
const scaleValueDisplay = document.getElementById("scaleValue");
const algorithmSelect = document.getElementById("algorithmSelect");

const img = new Image();
img.src = "images/wallpaper3.png";

function render() {
    if (!img.complete) return;

    const scale = parseInt(scaleSlider.value);
    scaleValueDisplay.innerText = `${scale}x`;

    // Calculate low-res dimensions
    const width = Math.floor(window.innerWidth / scale);
    const height = Math.floor(window.innerHeight / scale);

    // Set canvas dimensions
    canvas.width = width;
    canvas.height = height;

    // Draw image to fit the low-res canvas
    const imgAspect = img.width / img.height;
    const canvasAspect = width / height;

    let drawW, drawH, offsetW, offsetH;

    if (imgAspect > canvasAspect) {
        drawH = height;
        drawW = height * imgAspect;
        offsetW = (width - drawW) / 2;
        offsetH = 0;
    } else {
        drawW = width;
        drawH = width / imgAspect;
        offsetW = 0;
        offsetH = (height - drawH) / 2;
    }

    ctx.drawImage(img, offsetW, offsetH, drawW, drawH);

    const imageData = ctx.getImageData(0, 0, width, height);
    const grayimg = RGBtoGrayscale(imageData, width, height, algorithmSelect.value);
    ctx.putImageData(grayimg, 0, 0);
}

img.addEventListener("load", render);
scaleSlider.addEventListener("input", render);
algorithmSelect.addEventListener("change", render);

// Handle window resize
window.addEventListener("resize", render);
