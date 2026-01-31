## Usage
Because this project uses **JavaScript Modules** and performs **Pixel Manipulation** on canvas, you cannot simply open the `index.html` file in your browser from your file system. It must be served via a local web server to avoid CORS (Cross-Origin Resource Sharing) restrictions.

### Option 1: VS Code Live Server (Recommended)
1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Click **"Go Live"** in the bottom right corner of the status bar.

### Option 2: Python (Instant)
If you have Python installed, run one of these commands in your terminal:

**Python 3.x:**
```bash
python -m http.server 8000
```

**Python 2.x:**
```bash
python -m SimpleHTTPServer 8000
```
Then visit `http://localhost:8000` in your browser.

### Option 3: Node.js (serve)
```bash
npx serve .
```

## Project Structure
- `index.html`: The main entry point and UI structure.
- `style.css`: Modern design system and custom UI components.
- `canvas.js`: Handling the rendering loop, canvas scaling, and image loading.
- `dither.js`: The core logic containing the dithering algorithm implementations.
- `images/`: Directory containing source images for the application.
