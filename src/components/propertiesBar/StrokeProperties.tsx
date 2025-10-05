import { RefObject, useState } from "react";
import * as fabric  from "fabric";
import addBorderToActiveObject from './bg-border-opacity/stroke'
import { Box, Divider, IconButton, Stack, Typography } from "@mui/material";
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import Draggable from "react-draggable";

interface PropertiesBarProps {
    canvasRef: RefObject<fabric.Canvas>;
    colorPickerStroke : boolean
    setColorPickerStroke: React.Dispatch<React.SetStateAction<boolean>>;
  }

const StrokeProperties: React.FC<PropertiesBarProps>  = ({canvasRef, colorPickerStroke, setColorPickerStroke}) => {
    const [stroke, setStroke] = useState({color:"black", size: 0});

    const fixedColor = [
        {nameColor: "black"}, {nameColor: "white"},
        {nameColor: "red"}, {nameColor: "#0e1d48"},
        {nameColor: "gray"},{nameColor: "#295136"},
        {nameColor: "#318cdd"}, {nameColor: "brown"},
        {nameColor: "#014a99"}, {nameColor: "#00748d"},
        {nameColor: "#460e69"}, {nameColor: "#f4e447"},
        {nameColor: "#fdb71b"}, {nameColor: "#fa681d"},
        {nameColor: "#fd8107"}, {nameColor: "#f32f3d"},
        {nameColor: "#d0333c"}, {nameColor: "#a91c2d"},
        {nameColor: "#136938"}, {nameColor: "#d8006f"},
        {nameColor: "#692146"}, {nameColor: "#295136"},
        {nameColor: "#d69a2c"}, 
    ]

  return (
    <>
        <Draggable>
            <Box sx={{position:"fixed"}}>
            {colorPickerStroke && <Box sx={{position:"fixed", right:"200px",top:"250px",bgcolor:"#181823", display:"flex", gap:1, justifyContent:"center", cursor:"pointer", flexWrap:"wrap", width:"150px", p:2, borderRadius:"15px"}}>
                  <Stack sx={{flexDirection:"row", gap:1, width:"100%", alignItems:"center"}}>
                  <Typography variant='body1' sx={{ width:"100%", color:"white"}}>Stroke</Typography>
                  <IconButton onClick={() => setColorPickerStroke(!colorPickerStroke)}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#a9a9b8" className="bi bi-x-lg" viewBox="0 0 16 16">
                    <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
                  </svg>
                  </IconButton>
                  </Stack>
          
                  <Divider sx={{width:"100%",bgcolor:"#a9a9b8"}}/>
          
          
          <Stack sx={{flexDirection:"column", justifyContent:"space-between", alignItems:"center", width:"100%"}}>
          {/* function color */}
          <Box sx={{display:"flex",flexDirection:"row", justifyContent:"space-between", width:"100%", alignItems:"center"}}>
              <input type="text" value={stroke.color} onChange={(e) => {
                setStroke(prev => ({ ...prev, color: e.target.value }))
            }} style={{width:"80%",height:"1.5rem", border:"none", backgroundColor:"#2e2e38", paddingLeft:"5px", borderRadius:"7px", color:"#a9a9b8"}} placeholder='Ex : #2e2e38'/>
            <CheckBoxIcon sx={{color:"#2e2e38",height:"2rem", width:"2rem"}}  onClick={() => {
                  if (canvasRef.current) {
                    addBorderToActiveObject(canvasRef.current, stroke.color, stroke.size);
                  }
                }}/>
            </Box>
            {/* function size */}
            <Box sx={{display:"flex",flexDirection:"row", justifyContent:"space-between", width:"100%", alignItems:"center"}}>
              <input type="text" value={stroke.size} onChange={(e) => {
                setStroke(prev => ({ ...prev, size: parseFloat(e.target.value) || 0 }))
            }} style={{width:"80%",height:"1.5rem", border:"none", backgroundColor:"#2e2e38", paddingLeft:"5px", borderRadius:"7px", color:"#a9a9b8"}} placeholder='Ex : #2e2e38'/>
            <CheckBoxIcon sx={{color:"#2e2e38",height:"2rem", width:"2rem"}}  onClick={() => {
                  if (canvasRef.current) {
                    addBorderToActiveObject(canvasRef.current, stroke.color, stroke.size);
                  }
                }}/>
            </Box>
            </Stack>

            <Box sx={{display:"flex", gap:2, justifyContent:"center", cursor:"pointer", flexWrap:"wrap", mt:1}}>
              {fixedColor.map((item) =>(
                <Box sx={{bgcolor:item.nameColor, width:"15px", height:"15px"}} onClick={()=> {
                  if (canvasRef.current) {
                    addBorderToActiveObject(canvasRef.current, item.nameColor, stroke.size);
                  }
                }}/>
              ))}
            </Box>

          </Box>}
          </Box></Draggable>
    </>
  )
}

export default StrokeProperties