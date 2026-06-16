# Imperial Treasures - Interactive 3D Palace Museum Gallery

## Project Overview

This project is a web-based 3D virtual museum inspired by famous collections and exhibition themes of the Palace Museum in Beijing. It uses Three.js to create an immersive gallery where users can inspect cultural artifacts through camera navigation, object selection, animated lighting, and contextual information panels.

The exhibit models are educational 3D visualizations rather than exact digital twins. The project avoids copying museum images directly and instead uses procedural geometry and canvas-generated textures to represent cultural heritage objects.

## How to Run

Because this project uses JavaScript modules, run it through a local web server.

### Option 1: Python

```bash
cd palace-museum-3d
python3 -m http.server 5173
```

Then open:

```text
http://localhost:5173
```

### Option 2: VS Code Live Server

Open the `palace-museum-3d` folder in VS Code and start Live Server from `index.html`.

## Controls

- Drag the mouse to rotate the view.
- Use the mouse wheel to zoom in and out.
- Click an exhibit to open its information panel.
- Use the top navigation buttons to jump between gallery zones.
- Use the exhibit list at the bottom to focus a specific artifact.
- Press the music button to enable or disable ambient audio.

## Implemented Features

- Interactive 3D gallery built with Three.js.
- Palace-inspired interior space with walls, beams, carpet, lights, pedestals, and glass cases.
- Five cultural heritage exhibits:
  - Along the River During the Qingming Festival
  - A Thousand Li of Rivers and Mountains
  - Qianlong multi-glaze porcelain vase
  - Gold Cup of Eternal Stability
  - Ritual bronze vessel
- Raycasting-based click selection.
- Animated camera focus for selected exhibits.
- Responsive layout for desktop and mobile screens.
- Procedural textures for scroll paintings, porcelain glaze, gold, bronze patina, carpet, and floor.
- Contextual information panel for historical explanation and HCI design focus.
- Optional ambient audio generated with the Web Audio API.

## File Structure

```text
palace-museum-3d/
├── index.html
├── styles.css
├── src/
│   └── app.js
├── vendor/
│   └── three/
├── README.md
└── report.md
```

## External Library

This project includes local copies of Three.js and OrbitControls under `vendor/three/`, so the submitted project can run without downloading JavaScript libraries from a CDN.

## Research Sources

- The Palace Museum overview and collection categories: https://en.wikipedia.org/wiki/Palace_Museum
- Along the River During the Qingming Festival: https://en.wikipedia.org/wiki/Along_the_River_During_the_Qingming_Festival
- A Thousand Li of Rivers and Mountains / Wang Ximeng: https://en.wikipedia.org/wiki/Wang_Ximeng
- Qianlong multi-glaze vase: https://zh.wikipedia.org/wiki/%E6%B8%85%E4%B9%BE%E9%9A%86%E5%90%84%E7%A7%8D%E9%87%89%E5%BD%A9%E5%A4%A7%E7%93%B6
- Gold Cup of Eternal Stability: https://zh.wikipedia.org/wiki/%E9%87%91%E7%93%AF%E6%B0%B8%E5%9B%BA%E6%9D%AF
