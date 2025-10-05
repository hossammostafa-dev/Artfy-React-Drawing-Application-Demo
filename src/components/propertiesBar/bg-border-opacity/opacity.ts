
import * as fabric  from "fabric";

export const setActiveObjectOpacity = (canvas: fabric.Canvas, opacity: number): void => {
    const activeObject = canvas.getActiveObject(); // الحصول على العنصر النشط
  
    if (activeObject) {
      if (opacity < 0 || opacity > 1) {
        console.error("Opacity value must be between 0 and 1.");
        return;
      }
      activeObject.set('opacity', opacity); // ضبط قيمة الشفافية
      canvas.renderAll(); // تحديث الكانفاس
    } else {
      console.log("No active object is selected.");
    }
  };