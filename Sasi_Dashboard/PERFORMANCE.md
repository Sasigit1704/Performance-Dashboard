# PERFORMANCE.md
FPS ~60 stable for 10k data points.
Used requestAnimationFrame + limited data array.
Future: OffscreenCanvas or Web Workers.

The dashboard keeps steady 60FPS by using requestAnimationFrame for drawing and by storing only the latest 10,000 points. Canvas was chosen over SVG for better rendering speed with large data. During testing, it stayed around 58–60 FPS without lag. In future, I can add Web Workers to handle data updates on a separate thread.