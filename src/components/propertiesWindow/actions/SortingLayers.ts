import * as fabric from "fabric";


export const bringActiveObjectToFront = (canvas: fabric.Canvas): void => {
  const activeObject = canvas.getActiveObject();
  if (activeObject) {
  // ليكون آخر عنصر في الترتيب
  canvas.bringObjectToFront(activeObject)

    // تحديث الكانفاس
    canvas.renderAll();
  } else {
    console.log("No active object selected.");
  }
};

export const bringActiveObjectToForward = (canvas: fabric.Canvas): void => {
  const activeObject = canvas.getActiveObject();
  if (activeObject) {

    // ليكون آخر عنصر في الترتيب
    canvas.bringObjectForward(activeObject)

    // تحديث الكانفاس
    canvas.renderAll();
  } else {
    console.log("No active object selected.");
  }
};




export const sendActiveObjectToBackward = (canvas: fabric.Canvas): void => {
  const activeObject = canvas.getActiveObject();
  if (activeObject) {
  

    // إضافته مرة أخرى ليكون أول عنصر في الترتيب
    canvas.sendObjectBackwards(activeObject)

    // تحديث الكانفاس
    canvas.renderAll();
  } else {
    console.log("No active object selected.");
  }
};