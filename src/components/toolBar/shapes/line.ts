import * as fabric from "fabric";

let lineIdCounter: number = 0;

const createLine = (
  x1: number, // نقطة البداية X
  y1: number, // نقطة البداية Y
  x2: number, // نقطة النهاية X
  y2: number, // نقطة النهاية Y
  color: string, // لون الخط
  canvas: fabric.Canvas
): void => {
  const line = new fabric.Line([x1, y1, x2, y2], {
    stroke: color,
    strokeWidth: 2,
    selectable: true,
    originX: "center",
    originY: "center",
    borderColor: "#f6522b", // لون الحواف
    borderScaleFactor: 1, // عرض الحواف عند تحديد الكائن
    cornerColor: "#f6522b", // لون المقابض
    cornerSize: 10, // حجم المقابض
    cornerStyle: "circle", // شكل المقابض: "circle" أو "rect"
    transparentCorners: false, // إذا كانت زوايا المقابض شفافة أم لا
  });

  line.set({
    id: `line_${lineIdCounter}`,
  });

  lineIdCounter++;

  canvas.add(line);
  canvas.renderAll();
};

export default createLine;
