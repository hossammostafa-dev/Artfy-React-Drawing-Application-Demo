
import * as fabric from "fabric";

// عداد لتوليد ID فريد لكل مربع
let squareIdCounter: number = 0;

const creatSquare = (
  x: number, // إحداثيات مركز المربع
  y: number, // إحداثيات مركز المربع
  size: number, // طول ضلع المربع
  color: string, // لون المربع
  canvas: fabric.Canvas // مرجع كائن Canvas الموجود
): void => {
  // إنشاء مربع باستخدام Fabric.js
  const square = new fabric.Rect({
    width: size,
    height: size,
    fill: color,
    left: x - size / 2, // تحويل مركز المربع لإحداثيات الزاوية العلوية اليسرى
    top: y - size / 2,
    originX: "center", // تعيين نقطة الأصل أفقيًا
    originY: "center", // تعيين نقطة الأصل رأسيًا
    rx: 0, // انحناء الزوايا أفقيًا
    ry: 0, // انحناء الزوايا رأسيًا
    borderColor: "#f6522b", // لون الحواف
    borderScaleFactor: 1, // عرض الحواف عند تحديد الكائن
    cornerColor: "#f6522b", // لون المقابض
    cornerSize: 10, // حجم المقابض
    cornerStyle: "circle", // شكل المقابض: "circle" أو "rect"
    transparentCorners: false, // إذا كانت زوايا المقابض شفافة أم لا
  });

  // إضافة المربع إلى الـ canvas
  canvas.add(square);

  // السماح بتحريك المربع
  square.set({
    selectable: true,
    id: `square_${squareIdCounter}`, // يجعل المربع قابلاً للتحديد
  });

  // زيادة العداد للـ id التالي
  squareIdCounter++;

  // عرض المربع على الـ canvas
  canvas.renderAll();

  // حفظ الحالة الأصلية للمربع
  const originalState = { rx: square.rx, ry: square.ry };

   // تحميل أيقونات التحكم
   const rxIcon = new Image();
   rxIcon.src = "../../../public/cercle-8-svgrepo-com.svg"; // ضع مسار الأيقونة هنا
 
   const resetIcon = new Image();
   resetIcon.src = "../../../public/square-svgrepo-com.svg"; // ضع مسار الأيقونة هنا

  // إضافة التحكم في انحناء الزوايا
  square.on('selected', () => {
    const rxControl = new fabric.Control({
      x: 0.5,
      y: -0.5,
      offsetY: -20,
      cursorStyle: 'pointer',
      mouseUpHandler: (_, transform) => {
        const target = transform.target;
        const rect = target as fabric.Rect;
        rect.set('rx', rect.rx + 5);
        rect.set('ry', rect.ry + 5);
        canvas.renderAll();
      },
      render: (ctx, left, top) => {
        // رسم الأيقونة بدلاً من المربع
      ctx.drawImage(rxIcon, left - 10, top - 10, 15, 15);
      },
    });

    const resetControl = new fabric.Control({
      x: -0.5,
      y: -0.5,
      offsetY: -20,
      cursorStyle: 'pointer',
      mouseUpHandler: (_, transform) => {
        const target = transform.target;
        const rect = target as fabric.Rect;
        rect.set('rx', originalState.rx);
        rect.set('ry', originalState.ry);
        canvas.renderAll();
      },
      render: (ctx, left, top) => {
        // رسم الأيقونة بدلاً من المربع
      ctx.drawImage(resetIcon, left - 8, top - 10, 10, 10);
      },
    });

    square.controls = {
      ...square.controls,
      rxControl,
      resetControl,
    };
  });
};

export default creatSquare;
