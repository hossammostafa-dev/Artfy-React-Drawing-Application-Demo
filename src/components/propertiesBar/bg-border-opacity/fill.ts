
import * as fabric  from "fabric";

 const changeActiveFillColor = (
    canvas: fabric.Canvas,
    newColor: string
  ): void => {
    const activeObject = canvas.getActiveObject();
  
    if (activeObject) {
      activeObject.set("fill", newColor);
      canvas.renderAll();
    } else {
      console.error("لم يتم تحديد أي دائرة.");
    }
  };

  export default changeActiveFillColor 