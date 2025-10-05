import React, { useEffect, useRef, useState } from "react";
import { Box, Button } from "@mui/material";
import { ToolBar } from "./toolBar/ToolBar";
import { TopBar } from "./topBar/TopBar";
import * as fabric from "fabric";
import PropertiesBar from "./propertiesBar/PropertiesBar";
import PropertiesWindow from "./propertiesWindow/PropertiesWindow";
import { enableAlignmentGuides } from "../utils/enableAlignmentGuides";
import { useLocation } from "react-router-dom";
import RotateLeftRoundedIcon from '@mui/icons-material/RotateLeftRounded';

const CanvasCreator = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<fabric.Canvas | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [originalSize, setOriginalSize] = useState({ width: 600, height: 500 });
    const location = useLocation()

  // استخراج القيم من شريط البحث
  const searchParams = new URLSearchParams(location.search)
  const width = Number(searchParams.get("width")) || 600
  const height = Number(searchParams.get("height")) || 500

  useEffect(() => {
    createCanvas(width, height)
  }, [width, height])


  const createCanvas = (
    width: number = 600,
    height: number = 500,
  ): void => {
    if (containerRef.current) {
      containerRef.current.innerHTML = "";

      const canvasEl = document.createElement("canvas");
      canvasEl.width = width;
      canvasEl.height = height;

      containerRef.current.appendChild(canvasEl);

      const canvas = new fabric.Canvas(canvasEl);
      canvasRef.current = canvas;

      // تفعيل خطوط المحاذاة
    enableAlignmentGuides(canvas);

      // حفظ الحجم الأصلي
      setOriginalSize({ width, height });

      // مستطيل خلفية
      const backgroundRect = new fabric.Rect({
        left: 0,
        top: 0,
        width,
        height,
        fill: "white",
        selectable: false,
      });
      canvas.add(backgroundRect);

      // -------------------[ Zoom with Ctrl + Mouse Wheel ]-------------------
      canvas.on("mouse:wheel", function (opt) {
        if (!opt.e.ctrlKey) return;

        const delta = opt.e.deltaY;
        let zoom = canvas.getZoom();
        zoom *= 0.999 ** delta;

        canvas.setZoom(zoom);

        // تغيير أبعاد الكانفاس ليتناسب مع التكبير
        const newWidth = originalSize.width * zoom;
        const newHeight = originalSize.height * zoom;

        canvas.setDimensions({ width: newWidth, height: newHeight });

        // تحديث حجم عنصر الكانفاس في DOM
        const el = canvas.getElement(); // HTMLCanvasElement
        el.style.width = `${newWidth}px`;
        el.style.height = `${newHeight}px`;

        opt.e.preventDefault();
        opt.e.stopPropagation();

        // -------------------[ Horizontal Scroll with Shift + Mouse Wheel ]-------------------
        // التمرير الأفقي عند الضغط على Shift
        if (opt.e.shiftKey) {
          const delta = opt.e.deltaY;
          const newScrollLeft = containerRef.current!.scrollLeft + delta;

          // تحديث التمرير الأفقي
          containerRef.current!.scrollLeft = newScrollLeft;

          opt.e.preventDefault();
          opt.e.stopPropagation();
        }
      });
    }
  };


  const handleContextMenu = (event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    setPosition({ x: event.pageX, y: event.pageY - 200 });
    setIsVisible(true);
  };

  const handleClick = () => {
    setIsVisible(false);
  };

  const resetCanvas = () => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;

      // إعادة التكبير إلى الوضع الأصلي
      canvas.setZoom(1);

      // إعادة أبعاد الكانفاس إلى القيم الأصلية
      const { width, height } = originalSize;
      canvas.setDimensions({ width, height });

      // إعادة حجم عنصر الكانفاس في DOM
      const el = canvas.getElement();
      el.style.width = `${width}px`;
      el.style.height = `${height}px`;

      // إعادة التمرير الأفقي إلى البداية
      if (containerRef.current) {
        containerRef.current.scrollLeft = 0;
      }
    }
  };


  return (
    <>
      <TopBar canvasRef={canvasRef} />
      <ToolBar canvasRef={canvasRef} />
      <PropertiesBar canvasRef={canvasRef} />
      {isVisible && <PropertiesWindow position={position} canvasRef={canvasRef} />}
      <Button onClick={resetCanvas} sx={{position:"fixed", bottom:"5px", zIndex:"1", left:"20px", textTransform:"capitalize",color:"#a9a9b8", width:"90px", display:"flex", alignItems:"center", justifyContent:"center" }}>
        Reset
        <RotateLeftRoundedIcon sx={{color:"#a9a9b8", height: "20px"}}/>
        </Button>
      {/* <Button onClick={deleteCanvas} sx={{position:"fixed", bottom:"5px", zIndex:"1", left:"200px", textTransform:"capitalize",color:"#a9a9b8", width:"90px", }}>DeleteIconl</Button> */}
      <Box
        onContextMenu={handleContextMenu}
        onClick={handleClick}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "start",
          height: "100vh",
          width: "99.5%",
          bgcolor: "#2e2e38",
        }}
      >
        <Box
          ref={containerRef}
          sx={{
            width: "100%",
            height: "100%",
            overflowX: "auto",
            OverflowY: "auto",
            display: "flex",
            justifyContent: "center",
            mt:3
          }}
        >
        </Box>
       
      </Box>
    </>
  );
};

export default CanvasCreator;
