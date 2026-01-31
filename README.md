## Demo
![Demo](https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExN3hvcWxrbnI5eHo0NGZzanZ5d3NtbXcyYjdvZGRsMDBkY3N5c2VmYiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/WjI6T3e2xqIafQQ4Iz/giphy.gif)
## Usage
Because this project uses JavaScript Modules and performs Pixel Manipulation on canvas, you cannot simply open the `index.html` file in your browser from your file system. It must be served via a local web server to avoid CORS (Cross-Origin Resource Sharing) restrictions.

### Option 1: VS Code Live Server
1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Click **"Go Live"** in the bottom right corner of the status bar.

### Option 2: Python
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

### Option 3: Node.js
```bash
npx serve .
```

## Project Structure
- `index.html`: The main entry point and UI structure.
- `style.css`: Modern design system and custom UI components.
- `canvas.js`: Handling the rendering loop, canvas scaling, and image loading.
- `dither.js`: The core logic containing the dithering algorithm implementations.
- `images/`: Directory containing source images for the application.


