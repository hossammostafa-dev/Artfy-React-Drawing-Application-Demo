import * as fabric from "fabric";

// عداد لتوليد ID فريد لكل خماسي
let pentagonIdCounter = 0;

const createPentagon = (
  x: number,
  y: number,
  radius: number,
  color: string,
  canvas: fabric.Canvas
): void => {
  const getPentagonPoints = (cx: number, cy: number, r: number): { x: number; y: number }[] => {
    const points: { x: number; y: number }[] = [];
    const angleOffset = -Math.PI / 2; // تدوير البداية للأعلى

    for (let i = 0; i < 5; i++) {
      const angle = angleOffset + (2 * Math.PI * i) / 5;
      points.push({
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle),
      });
    }

    return points;
  };

  const pentagonPoints = getPentagonPoints(0, 0, radius);

  const pentagon = new fabric.Polygon(pentagonPoints, {
    left: x,
    top: y,
    fill: color,
    originX: "center",
    originY: "center",
    selectable: true,
    objectCaching: false,
    borderColor: "#f6522b", // لون الحواف
    cornerColor: "#f6522b",
    cornerSize: 10,
    cornerStyle: "circle",
    transparentCorners: false,
  });

  pentagon.set("id", `pentagon_${pentagonIdCounter}`);
  pentagonIdCounter++;

  canvas.add(pentagon);
  canvas.setActiveObject(pentagon);
  canvas.renderAll();
};

export default createPentagon;
