import { IconButton, Paper } from "@mui/material"
import creatCircle from "./shapes/Circle";
import * as fabric  from "fabric";
import SquareIcon from '@mui/icons-material/Square';
import CircleIcon from '@mui/icons-material/Circle';
import { useState } from "react";
import creatSquare from "./shapes/square"
import WindowIcon from '@mui/icons-material/Window';
import AdjustIcon from '@mui/icons-material/Adjust';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ImageIcon from '@mui/icons-material/Image';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import CategoryIcon from '@mui/icons-material/Category';
import createRhombus from "./shapes/rhombus";
import createTriangle from "./shapes/triangle";
import createLine from "./shapes/line";
import createEditableText from "./createText";
import createStar from "./shapes/star";
import createPentagon from "./shapes/pentagon";
import enableFreeDrawing, { disableFreeDrawing } from "./freeDrawing";


interface ChildComponentProps {
  canvasRef: React.RefObject<fabric.Canvas>;
}

export const ToolBar: React.FC<ChildComponentProps> = ({canvasRef}) => {
const [activateFreeDrawing, setActivateFreeDrawing] = useState<boolean>(false)
const [showShapes, setShowShapes] = useState<boolean>(false);

const freeDrawing = () => {
  const newState = !activateFreeDrawing;
  setActivateFreeDrawing(newState);
  if (canvasRef.current) {
    if (newState) {
      enableFreeDrawing(canvasRef.current);
    } else {
      disableFreeDrawing(canvasRef.current);
    }
  }
};

  return (
    <>
    <Paper sx={{width:"20px",bgcolor:"#181823", position:"fixed", top:"70px", left:"10px", display:"flex", flexDirection:"column",alignItems:"center", justifyContent:"center",gap:1, p:2, borderRadius:4, boxShadow:'0 0px 10px rgba(15, 15, 15, 0.4)', zIndex:"1000"}}>
      <IconButton>
      <WindowIcon sx={{width:"20px", height:"20px", color:"#a9a9b8"}}/>
      </IconButton>
     
      <IconButton onClick={() => {
        createEditableText(100, 100, "Write Here", "black", "Arial", 20 , canvasRef.current!);
      }}>
      <TextFieldsIcon sx={{width:"20px", height:"20px", color:"#a9a9b8"}}/>
      </IconButton>

      <IconButton>
      <CloudUploadIcon sx={{width:"20px", height:"20px", color:"#a9a9b8"}}/>
      </IconButton>

      <IconButton>
      <ImageIcon sx={{width:"20px", height:"20px", color:"#a9a9b8"}}/>
      </IconButton>

      <IconButton onClick={() => {
        setShowShapes(!showShapes);
      }}>
      <CategoryIcon sx={{width:"20px", height:"20px", color:"#a9a9b8"}}/>
      </IconButton>

      <IconButton onClick={freeDrawing}>
      <AdjustIcon sx={{width:"20px", height:"20px", color:activateFreeDrawing ?  "#f6522b" :"#a9a9b8" }}/>
      </IconButton>
    </Paper>

{showShapes && <Paper sx={{width:"100px",bgcolor:"#181823", position:"fixed", left:"65px", display:"flex", flexDirection:"row",flexWrap:"wrap", justifyContent:"center",gap:1, borderRadius:3, top:"180px", cursor:"pointer", zIndex:"1000", py:1}}>
      <IconButton>
        <SquareIcon sx={{color:"#a9a9b8", width:"20px", height:"20px"}} onClick={() => {
          if (canvasRef.current) {
            creatSquare(200, 200, 50, "black", canvasRef.current);
          }
        }}/>
      </IconButton>

      <IconButton>
        <CircleIcon sx={{color:"#a9a9b8", width:"20px", height:"20px"}} onClick={() => {
          if (canvasRef.current) {
            creatCircle(200, 200, 50, "black", canvasRef.current);
          }
        }}/>
      </IconButton>

      <IconButton sx={{color:"#a9a9b8"}}onClick={() => {
        if (canvasRef.current) {
          createTriangle(200, 200, 50, "black", canvasRef.current);
        }
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-triangle-fill" viewBox="0 0 16 16">
          <path fill-rule="evenodd" d="M7.022 1.566a1.13 1.13 0 0 1 1.96 0l6.857 11.667c.457.778-.092 1.767-.98 1.767H1.144c-.889 0-1.437-.99-.98-1.767z"/>
        </svg>
      </IconButton>

      <IconButton sx={{color:"#a9a9b8"}} onClick={() => {
        if (canvasRef.current) {
          createRhombus(200, 200, 50, "black", canvasRef.current);
        }
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-diamond-fill" viewBox="0 0 16 16">
          <path fill-rule="evenodd" d="M6.95.435c.58-.58 1.52-.58 2.1 0l6.515 6.516c.58.58.58 1.519 0 2.098L9.05 15.565c-.58.58-1.519.58-2.098 0L.435 9.05a1.48 1.48 0 0 1 0-2.098z"/>
        </svg>
      </IconButton>
      
      <IconButton sx={{color:"#a9a9b8"}} onClick={() => {
        if (canvasRef.current) {
          createStar(250, 250, 50, "black", canvasRef.current);
        }
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
          <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
        </svg>
      </IconButton>
      
      <IconButton sx={{color:"#a9a9b8"}} onClick={() => {
        if (canvasRef.current) {
          createPentagon(250, 250, 50, "black", canvasRef.current);
        }
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-pentagon-fill" viewBox="0 0 16 16">
          <path d="M7.685.256a.5.5 0 0 1 .63 0l7.421 6.03a.5.5 0 0 1 .162.538l-2.788 8.827a.5.5 0 0 1-.476.349H3.366a.5.5 0 0 1-.476-.35L.102 6.825a.5.5 0 0 1 .162-.538l7.42-6.03Z"/>
        </svg>
      </IconButton>

            <IconButton sx={{color:"#a9a9b8"}} onClick={() => {
        if (canvasRef.current) {
          createLine(100, 100, 200, 150, "black", canvasRef.current);
        }
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-slash-lg" viewBox="0 0 16 16">
          <path fill-rule="evenodd" d="M13.854 2.146a.5.5 0 0 1 0 .708l-11 11a.5.5 0 0 1-.708-.708l11-11a.5.5 0 0 1 .708 0"/>
        </svg>
      </IconButton>
      </Paper>}
    </>
  )
}
