import * as fabric from "fabric";

// عداد لتوليد ID فريد لكل نجمة
let starIdCounter = 0;

const createStar = (
  x: number,
  y: number,
  radius: number,
  color: string,
  canvas: fabric.Canvas
): void => {
  // دالة تولد إحداثيات شكل نجمة (5 رؤوس)
  const getStarPoints = (cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: number) => {
    const step = Math.PI / spikes;
    const points: { x: number; y: number }[] = [];

    for (let i = 0; i < 2 * spikes; i++) {
      const r = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = i * step;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      points.push({ x, y });
    }

    return points;
  };

  // إنشاء النقاط النجمية
  const starPoints = getStarPoints(0, 0, 5, radius, radius / 2);

  const star = new fabric.Polygon(starPoints, {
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

  // تعيين ID فريد
  star.set("id", `star_${starIdCounter}`);
  starIdCounter++;

  canvas.add(star);
  canvas.setActiveObject(star);
  canvas.renderAll();
};

export default createStar;
