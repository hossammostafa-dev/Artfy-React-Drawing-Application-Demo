import * as fabric  from "fabric";

 // عداد لتوليد ID فريد لكل دائرة
 let circleIdCounter:number = 0;

const creatCircle = (
  x: number, // إحداثيات مركز الدائرة
  y: number, // إحداثيات مركز الدائرة
  radius: number, // نصف قطر الدائرة
  color: string, // لون الدائرة
  canvas: fabric.Canvas // مرجع كائن Canvas الموجود
): void => {

    // إنشاء دائرة باستخدام Fabric.js
    const circle = new fabric.Circle({
      radius: radius,
      fill: color,
      left: x - radius, // تحويل مركز الدائرة لإحداثيات الزاوية العلوية اليسرى
      top: y - radius,
      originX: "center", // تعيين نقطة الأصل أفقيًا
      originY: "center", // تعيين نقطة الأصل رأسيًا
      borderColor: "#f6522b", // لون الحواف
      borderScaleFactor: 1, // عرض الحواف عند تحديد الكائن
      cornerColor: "#f6522b", // لون المقابض
      cornerSize: 10, // حجم المقابض
      cornerStyle: "circle", // شكل المقابض: "circle" أو "rect"
      transparentCorners: false, // إذا كانت زوايا المقابض شفافة أم لا
    });

    // إضافة الدائرة إلى الـ canvas
    canvas.add(circle);

    // السماح بتحريك الدائرة
    circle.set({
      selectable: true,
      id: `circle_${circleIdCounter}` // يجعل الدائرة قابلة للتحديد
    });
    // زيادة العداد للـ id التالي
    circleIdCounter++;

    // عرض الدائرة على الـ canvas
    canvas.renderAll();
  }

  


export default creatCircle;
