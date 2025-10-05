import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import {Stack } from '@mui/material';
import * as fabric  from "fabric";
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import { useNavigate } from 'react-router-dom';


interface ChildComponentProps {
  canvasRef: React.RefObject<fabric.Canvas>;
}

export const TopBar: React.FC<ChildComponentProps> = ({canvasRef}) => {
  const navigate = useNavigate()

 
    // حفظ الصورة
    const downloadCanvasAsImage = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const imageURL = canvas.toDataURL({ format: "png", multiplier: 1 }); // تحويل المحتوى إلى رابط بيانات
  
        // إنشاء عنصر رابط <a>
        const link = document.createElement("a");
        link.href = imageURL;
        link.download = "image.png"; // اسم الصورة
  
        // النقر على الرابط لتنزيل الصورة
        link.click();
      }
    };
  return (
    <>
     <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{bgcolor:"#181823"}}>
        <Toolbar variant="dense" sx={{display:"flex", flexDirection:"row", alignItems:"center", justifyContent:"space-between"}}>
         
          <Stack direction={"row"} alignItems={"center"}>
          
          <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
            <MenuIcon sx={{color:"#a9a9b8", fontSize:"30px"}}/>
          </IconButton>

          <Typography onClick={ () => navigate(`/`)} variant="h6" color="#a9a9b8" fontWeight={"bold"} sx={{cursor: "pointer"}}>
            ArtFy
          </Typography>

          </Stack>
          
          <Stack direction={"row"} alignItems={"center"} gap={2}>
            <IconButton onClick={downloadCanvasAsImage}>
              <SaveAltIcon sx={{color:"#a9a9b8", fontSize:"25px"}}/>
            </IconButton>

            {/* <Button variant="contained" sx={{textTransform:"capitalize", height:"30px", bgcolor:"#f6522b"}} >Create</Button> */}
          </Stack>
        </Toolbar>
      </AppBar>
    </Box>
    </>
  )
}
