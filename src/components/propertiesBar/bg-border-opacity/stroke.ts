
import * as fabric  from "fabric";


const addBorderToActiveObject = (
    canvas: fabric.Canvas, // مرجع كائن الـ Canvas
    borderColor: string, // لون الحواف
    borderWidth: number, // سمك الحواف
    // borderOpacity: number // شفافية الحواف (قيمة بين 0 و 1)
): void => {
    // الحصول على الكائن النشط في اللوحة
    const activeObject = canvas.getActiveObject();
  
    if (activeObject) {
      // إضافة الحواف للكائن النشط
      activeObject.set({
        stroke: borderColor, // لون الحواف
        strokeWidth: borderWidth, // سمك الحواف
        strokeOpacity: 0.1, // شفافية الحواف
    });
  
      // إعادة عرض اللوحة لتطبيق التحديثات
      canvas.renderAll();
    } else {
      console.log("لا يوجد كائن نشط على اللوحة لإضافة الحواف.");
    }
  };
  
  export default addBorderToActiveObject;
  