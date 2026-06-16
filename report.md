# Course Project Report

## Project Title

**Imperial Treasures: An Interactive 3D Palace Museum Gallery**

## 1. Brief Description of the Program

This project is an interactive 3D virtual museum inspired by the Palace Museum in Beijing and several famous Chinese cultural artifacts. The goal is to explore how spatial interaction, visual focus, and contextual panels can support cultural heritage learning in a browser-based Human-Computer Interaction system.

The program is implemented as a static web application using HTML, CSS, JavaScript, and Three.js. Users can enter a palace-inspired virtual gallery, rotate and zoom the camera, click exhibits, jump between gallery zones, and read concise historical descriptions. The project focuses on making traditional cultural artifacts more approachable through direct manipulation and immersive visual presentation.

## Program Structure and Modules

The program contains the following modules:

1. `index.html`

   This file defines the main page structure, including the 3D canvas, top navigation, exhibit list, information panel, and import map for Three.js.

2. `styles.css`

   This file defines the visual interface, including the museum heads-up display, artifact information panel, responsive layout, navigation buttons, and dark museum color system.

3. `src/app.js`

   This is the main program module. It creates the Three.js scene, camera, renderer, lights, controls, museum room, artifact models, procedural textures, raycasting selection, camera transitions, animation loop, and Web Audio ambient sound.

## Main Exhibits

The gallery contains five exhibits:

1. **Along the River During the Qingming Festival**

   This is represented as a long horizontal handscroll, because the original work is famous for its continuous urban scene and right-to-left viewing structure.

2. **A Thousand Li of Rivers and Mountains**

   This is represented as a blue-green landscape scroll with layered mountains and water textures inspired by traditional mineral-color painting.

3. **Qianlong Multi-Glaze Vase**

   This is represented with a rotational porcelain form and multiple decorative glaze bands to show imperial ceramic craftsmanship.

4. **Gold Cup of Eternal Stability**

   This is represented as a golden ceremonial vessel with tripod legs, handles, jewel-like decorations, and display lighting.

5. **Ritual Bronze Vessel**

   This is represented as a bronze ritual object with dark patina, handles, raised texture, and a heavy display base.

The artifact models are educational visualizations and not exact digital replicas.

## 2. Implemented Requirements

The project implements the following requirements:

- A complete runnable web program.
- A local 3D virtual museum environment.
- Interactive camera control through mouse drag and wheel zoom.
- Clickable 3D exhibits using raycasting.
- Information panel that updates according to the selected exhibit.
- Navigation buttons for different museum zones.
- Exhibit shortcut list for quick access.
- Procedural textures for scrolls, porcelain, bronze, gold, floor, and carpet.
- Animated focus transitions when an exhibit is selected.
- Rotating artifact displays for object exhibits.
- Glass cases, pedestals, wall plaques, lights, and palace-inspired interior decoration.
- Responsive interface for both desktop and mobile screens.
- Optional ambient audio using the Web Audio API.
- English README file with running instructions.

## HCI Design Considerations

This project applies several HCI ideas:

- **Direct manipulation:** users click artifacts directly in the 3D scene.
- **Spatial memory:** artifacts are placed in different gallery zones so users can remember locations.
- **Progressive disclosure:** only selected artifacts show detailed text, reducing information overload.
- **Multimodal feedback:** visual highlights, camera movement, rotating objects, and optional sound create richer interaction.
- **Accessibility awareness:** the interface uses high contrast, large clickable controls, and textual descriptions.
- **Responsive design:** the control layout adapts to smaller screens.

## 3. Advantages and Disadvantages

## Advantages

The program has several advantages. First, it provides an immersive learning experience compared with a normal text-and-image webpage. Users can explore the space and choose artifacts actively. Second, the application is lightweight and easy to run because it does not require a complex backend or database. Third, the procedural models and textures avoid direct image copyright problems while still communicating the visual identity of the exhibits. Fourth, the program combines cultural heritage content with modern HCI techniques such as raycasting, camera animation, and responsive interface design.

## Disadvantages

The program also has limitations. The 3D objects are simplified visualizations, not accurate scanned models. Some details of the real artifacts cannot be fully represented by procedural geometry. The historical descriptions are concise and do not include advanced academic explanations. In addition, the system does not currently support multi-user visits, VR headsets, or real museum database search.

## 4. How to Improve the Program

The program could be improved in several ways:

- Replace simplified models with high-quality photogrammetry or museum-authorized 3D scans.
- Add a guided tour mode with narration and step-by-step storytelling.
- Add a search system for artifacts, dynasties, materials, and categories.
- Add quiz interactions to evaluate learning outcomes.
- Add multilingual support, especially English and Chinese.
- Add accessibility features such as keyboard navigation and screen-reader-friendly exhibit summaries.
- Add VR mode through WebXR for more immersive museum visits.
- Store user behavior data to analyze attention, visit paths, and exhibit popularity.
- Add a backend content management system so curators can update exhibit data without editing source code.

## Conclusion

Imperial Treasures is a browser-based HCI project that explores how 3D interaction can support cultural heritage learning. By combining a virtual museum environment, clickable exhibits, procedural artifact rendering, and contextual information panels, the system creates a more engaging way to learn about Palace Museum-related cultural objects. Although the current version uses simplified models, it demonstrates the potential of interactive 3D interfaces in digital museum education.

## References

- The Palace Museum overview and collection categories. https://en.wikipedia.org/wiki/Palace_Museum
- Along the River During the Qingming Festival. https://en.wikipedia.org/wiki/Along_the_River_During_the_Qingming_Festival
- Wang Ximeng and A Thousand Li of Rivers and Mountains. https://en.wikipedia.org/wiki/Wang_Ximeng
- Qianlong multi-glaze vase. https://zh.wikipedia.org/wiki/%E6%B8%85%E4%B9%BE%E9%9A%86%E5%90%84%E7%A7%8D%E9%87%89%E5%BD%A9%E5%A4%A7%E7%93%B6
- Gold Cup of Eternal Stability. https://zh.wikipedia.org/wiki/%E9%87%91%E7%93%AF%E6%B0%B8%E5%9B%BA%E6%9D%AF
