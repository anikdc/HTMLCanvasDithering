//import { imageData } from "./canvas.js";

//RGBA, A for alpha
export function RGBtoGrayscale(grayimg) {
    for (var i = 0; i < grayimg.data.length; i += 4) {
        var red = grayimg.data[i];
        var green = grayimg.data[i + 1];
        var blue = grayimg.data[i + 2];
        grayimg.data[i] = grayimg.data[i + 1] = grayimg.data[i + 2] = (red * 6966 + green * 23436 + blue * 2366) >> 15;
    }
    return grayimg
}
