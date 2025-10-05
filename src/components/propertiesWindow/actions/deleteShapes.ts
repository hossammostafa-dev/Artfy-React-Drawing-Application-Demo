import * as fabric from "fabric";

const deleteActiveShapes = (canvas: fabric.Canvas): void => {
  // الحصول على العنصر النشط
  const activeObject = canvas.getActiveObject();

  if (activeObject) {
    // إزالة العنصر النشط من الكانفاس
    canvas.remove(activeObject);
    // تحديث الكانفاس
    canvas.renderAll();
  } else {
    console.error("لم يتم تحديد أي عنصر للحذف.");
  }
};

export default deleteActiveShapes;
