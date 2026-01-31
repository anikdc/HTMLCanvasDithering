//RGBA, A for alpha
export function RGBtoGrayscale(grayimg, width, height, algorithm = "Floyd-Steinberg") {
    let arrgray = []
    const data8 = grayimg.data; //individual color channel
    const data32 = new Uint32Array(data8.buffer);

    for (let i = 0; i < data32.length; i++) {
        const pixel = data32[i];

        // Little-endian RGBA → 0xAABBGGRR
        const red = pixel & 0xff;
        const green = (pixel >> 8) & 0xff;
        const blue = (pixel >> 16) & 0xff;

        let gray = (red * 6966 + green * 23436 + blue * 2366) >> 15;
        arrgray.push(gray)
    }

    if (algorithm === "Atkinson") {
        AtkinsonDithering(arrgray, width, height);
    } else if (algorithm === "Random") {
        RandomDithering(arrgray);
    } else {
        FloydSteinbergDithering(arrgray, width, height);
    }

    for (let i = 0; i < arrgray.length; i++) {
        const j = i * 4;
        data8[j] = arrgray[i]; //red
        data8[j + 1] = arrgray[i]; //green
        data8[j + 2] = arrgray[i]; //blue
    }

    return grayimg;
}

function RandomDithering(arrgray) {
    for (let i = 0; i < arrgray.length; i++) {
        let gray = arrgray[i];
        let rand = (gray + Math.random() * 255 - 170);

        if (rand > 170) {
            gray = 255;
        } else if (rand > 85 && rand < 170) {
            gray = 127;
        } else {
            gray = 0;
        }
        arrgray[i] = gray;
    }
}

function FloydSteinbergDithering(arrgray, width, height) {
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            let i = y * width + x; //pixels travelled so far
            let oldpixel = arrgray[i];
            let newpixel = oldpixel < 128 ? 0 : 255;
            arrgray[i] = newpixel;

            let error = oldpixel - newpixel;

            // checking for errors:
            // Right (x+1, y)
            if (x + 1 < width) {
                arrgray[i + 1] += error * 7 / 16;
            }
            // Bottom-Left (x-1, y+1)
            if (y + 1 < height && x - 1 >= 0) {
                arrgray[i + width - 1] += error * 3 / 16;
            }
            // Bottom (x, y+1)
            if (y + 1 < height) {
                arrgray[i + width] += error * 5 / 16;
            }
            // Bottom-Right (x+1, y+1)
            if (y + 1 < height && x + 1 < width) {
                arrgray[i + width + 1] += error * 1 / 16;
            }
        }
    }
}

function AtkinsonDithering(arrgray, width, height) {
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            let i = y * width + x; //pixels travelled so far
            let oldpixel = arrgray[i];
            let newpixel = oldpixel < 128 ? 0 : 255;
            arrgray[i] = newpixel;

            let error = oldpixel - newpixel;

            // Right (x+1, y)
            if (x + 1 < width) {
                arrgray[i + 1] += error * 1 / 8;
            }
            //Second Right
            if (x + 2 < width) {
                arrgray[i + 2] += error * 1 / 8;
            }
            // Bottom-Left (x-1, y+1)
            if (y + 1 < height && x - 1 >= 0) {
                arrgray[i + width - 1] += error * 1 / 8;
            }
            // Bottom (x, y+1)
            if (y + 1 < height) {
                arrgray[i + width] += error * 1 / 8;
            }
            // Bottom-Right (x+1, y+1)
            if (y + 1 < height && x + 1 < width) {
                arrgray[i + width + 1] += error * 1 / 8;
            }
            //Second Bottom
            if (y + 2 < height) {
                arrgray[i + width * 2] += error * 1 / 8;
            }
        }
    }
}

