import {Box, Divider, IconButton, Paper, Slider, Stack} from '@mui/material'
import {RefObject, useState} from 'react';
import * as fabric  from "fabric";
import Typography from '@mui/material/Typography';
import FillProperties from './FillProperties';
import { setActiveObjectOpacity } from "./bg-border-opacity/opacity";
import addBorderToActiveObject from './bg-border-opacity/stroke'
import StrokeProperties from './StrokeProperties';
import FontProperties from './FontProperties';

interface PropertiesBarProps {
  canvasRef: RefObject<fabric.Canvas>;
}

const PropertiesBar: React.FC<PropertiesBarProps> = ({canvasRef}) => {
  const [fillPicker, setFillPicker] = useState<boolean>(false);
  const [colorPickerStroke, setColorPickerStroke] = useState<boolean>(false);
    const [windowText, setWindowText] = useState<boolean>(false);
  const [opacity, setOpacity] = useState<number>(100); // حالة الشفافية بين 0 و 100

  // دالة لتحديث الشفافية
  const handleOpacityChange = (_event: Event, newValue: number | number[]) => {
    if (typeof newValue === 'number') {
      setOpacity(newValue);
      const opacityValue = newValue / 100; // تحويل القيمة من 0-100 إلى 0-1
      if (canvasRef.current) {
      setActiveObjectOpacity(canvasRef.current, opacityValue); // استدعاء الدالة لتغيير الشفافية
      }
    }
  };

  return (
    <>
        <Paper sx={{width:"150px", height:"83%",bgcolor:"#181823", position:"fixed", top:"70px", right:"10px", display:"flex", flexDirection:"column",alignItems:"center", justifyContent:"start",gap:1, p:2, borderRadius:4, overflow:"auto", scrollbarWidth:"none", "&::-webkit-scrollbar":{display:"none"}, boxShadow:'0 0px 10px rgba(15, 15, 15, 0.4)', zIndex:"1000"}}>
        {/* Fill */}
        <Stack sx={{flexDirection:"row", gap:1, width:"100%", alignItems:"center"}}>
        <Typography variant='body2' sx={{color:"#a9a9b8",  width:"100%"}}>Fill</Typography>
        <IconButton onClick={() => setFillPicker(!fillPicker)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#a9a9b8" className="bi bi-gear-fill" viewBox="0 0 16 16">
          <path d="M9.405 1.05c-.413-1.4-2.397-1.4-2.81 0l-.1.34a1.464 1.464 0 0 1-2.105.872l-.31-.17c-1.283-.698-2.686.705-1.987 1.987l.169.311c.446.82.023 1.841-.872 2.105l-.34.1c-1.4.413-1.4 2.397 0 2.81l.34.1a1.464 1.464 0 0 1 .872 2.105l-.17.31c-.698 1.283.705 2.686 1.987 1.987l.311-.169a1.464 1.464 0 0 1 2.105.872l.1.34c.413 1.4 2.397 1.4 2.81 0l.1-.34a1.464 1.464 0 0 1 2.105-.872l.31.17c1.283.698 2.686-.705 1.987-1.987l-.169-.311a1.464 1.464 0 0 1 .872-2.105l.34-.1c1.4-.413 1.4-2.397 0-2.81l-.34-.1a1.464 1.464 0 0 1-.872-2.105l.17-.31c.698-1.283-.705-2.686-1.987-1.987l-.311.169a1.464 1.464 0 0 1-2.105-.872zM8 10.93a2.929 2.929 0 1 1 0-5.86 2.929 2.929 0 0 1 0 5.858z"/>
        </svg>
        </IconButton>
        <FillProperties canvasRef={canvasRef} fillPicker={fillPicker}  setFillPicker={setFillPicker} /> 
        </Stack>
        
        <Divider sx={{width:"100%",bgcolor:"#a9a9b8"}}/>
        {/* stroke */}
        <Stack sx={{flexDirection:"row", gap:1, width:"100%", alignItems:"center", justifyContent:"space-between"}}>
        <Typography variant='body2' sx={{color:"#a9a9b8"}}>Stroke</Typography>
        <Box sx={{display:"flex", flexDirection:"row", justifyContent:"end",}}>
        <IconButton onClick={() => {
                  if (canvasRef.current) {
                    addBorderToActiveObject(canvasRef.current, "black", 2);
                  }
                }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="#a9a9b8" className="bi bi-plus" viewBox="0 0 16 16">
          <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4"/>
        </svg>
        </IconButton>
        <IconButton onClick={() => setColorPickerStroke(!colorPickerStroke)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#a9a9b8" className="bi bi-gear-fill" viewBox="0 0 16 16">
          <path d="M9.405 1.05c-.413-1.4-2.397-1.4-2.81 0l-.1.34a1.464 1.464 0 0 1-2.105.872l-.31-.17c-1.283-.698-2.686.705-1.987 1.987l.169.311c.446.82.023 1.841-.872 2.105l-.34.1c-1.4.413-1.4 2.397 0 2.81l.34.1a1.464 1.464 0 0 1 .872 2.105l-.17.31c-.698 1.283.705 2.686 1.987 1.987l.311-.169a1.464 1.464 0 0 1 2.105.872l.1.34c.413 1.4 2.397 1.4 2.81 0l.1-.34a1.464 1.464 0 0 1 2.105-.872l.31.17c1.283.698 2.686-.705 1.987-1.987l-.169-.311a1.464 1.464 0 0 1 .872-2.105l.34-.1c1.4-.413 1.4-2.397 0-2.81l-.34-.1a1.464 1.464 0 0 1-.872-2.105l.17-.31c.698-1.283-.705-2.686-1.987-1.987l-.311.169a1.464 1.464 0 0 1-2.105-.872zM8 10.93a2.929 2.929 0 1 1 0-5.86 2.929 2.929 0 0 1 0 5.858z"/>
        </svg>
        </IconButton>
        </Box>


        
        <StrokeProperties canvasRef={canvasRef} colorPickerStroke={colorPickerStroke} setColorPickerStroke={setColorPickerStroke}/> 
          </Stack>

        <Divider sx={{width:"100%",bgcolor:"#a9a9b8"}}/>
        {/* text */}
        <Stack sx={{flexDirection:"row", gap:1, width:"100%", alignItems:"center", justifyContent:"space-between"}}>
        <Typography variant='body2' sx={{color:"#a9a9b8"}}>Text</Typography>
        <Box sx={{display:"flex", flexDirection:"row", justifyContent:"end",}}>
        <IconButton onClick={() => setWindowText(!windowText)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#a9a9b8" className="bi bi-gear-fill" viewBox="0 0 16 16">
          <path d="M9.405 1.05c-.413-1.4-2.397-1.4-2.81 0l-.1.34a1.464 1.464 0 0 1-2.105.872l-.31-.17c-1.283-.698-2.686.705-1.987 1.987l.169.311c.446.82.023 1.841-.872 2.105l-.34.1c-1.4.413-1.4 2.397 0 2.81l.34.1a1.464 1.464 0 0 1 .872 2.105l-.17.31c-.698 1.283.705 2.686 1.987 1.987l.311-.169a1.464 1.464 0 0 1 2.105.872l.1.34c.413 1.4 2.397 1.4 2.81 0l.1-.34a1.464 1.464 0 0 1 2.105-.872l.31.17c1.283.698 2.686-.705 1.987-1.987l-.169-.311a1.464 1.464 0 0 1 .872-2.105l.34-.1c1.4-.413 1.4-2.397 0-2.81l-.34-.1a1.464 1.464 0 0 1-.872-2.105l.17-.31c.698-1.283-.705-2.686-1.987-1.987l-.311.169a1.464 1.464 0 0 1-2.105-.872zM8 10.93a2.929 2.929 0 1 1 0-5.86 2.929 2.929 0 0 1 0 5.858z"/>
        </svg>
        </IconButton>
        </Box>

        <FontProperties canvasRef={canvasRef} windowText={windowText} setWindowText={setWindowText}/> 
          </Stack>

        <Divider sx={{width:"100%",bgcolor:"#a9a9b8"}}/>
        {/* opacity */}
          <Stack sx={{ flexDirection:"row", width:"100%", gap:2, alignItems:"center"}}>
              <Typography variant='body2' sx={{color:"#a9a9b8"}}>Opacity</Typography>
              <Box sx={{ width: 130 , }}>
                <Slider sx={{ color: "#f6522b" }}
                  size="small"
                  value={opacity}
                  onChange={handleOpacityChange} // استدعاء الدالة عند التغيير
                  aria-label="Opacity Slider"
                  valueLabelDisplay="auto"
                  valueLabelFormat={(value) => `${value}%`} // عرض القيمة كنسبة مئوية
                  min={0}
                  max={100}/>
              </Box>
            </Stack> 

        </Paper>
    </>
  )
}

export default PropertiesBar