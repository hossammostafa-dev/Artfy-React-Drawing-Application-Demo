import { Box, Stack } from "@mui/material"
// import DeleteIcon from '@mui/icons-material/Delete';
// import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
// import * as fabric  from "fabric";


// interface ChildComponentProps {
//   canvasRef: React.MutableRefObject<fabric.Canvas | null>;
//   // originalSize: { width: number; height: number };
//   containerRef: React.MutableRefObject<HTMLDivElement | null>;
//   // resetCanvas: () => void;
// }

export const BottomBar = () => {

  return (
    <>
    <Box  sx={{position:'fixed', bottom:"10px",left:"10px", width:'84%', height:"30px", display:"flex", flexDirection:"row",justifyContent:"space-between", alignItems:"center"}}>
    <Stack
      sx={{
        flexDirection: "row",
        width: "15%",
        height: "100%",
        justifyContent: "start",
        gap: 1,
        cursor: "pointer",
      }}
    >
  {/* زر التصغير */}
  {/* <Box
    sx={{
      width: "20%",
      bgcolor: "#181823",
      color: "#a9a9b8",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100%",
      borderRadius: 1,
    }}

  >
    -
  </Box> */}

  <Box
    sx={{
      width: "60%",
      bgcolor: "#181823",
      color: "#a9a9b8",
      display: "flex",
      justifyContent: "start",
      alignItems: "start",
      height: "100%",
      borderRadius: 1,
    }}
  >
  </Box>

  {/* زر التكبير */}
  {/* <Box
    sx={{
      width: "20%",
      bgcolor: "#181823",
      color: "#a9a9b8",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100%",
      borderRadius: 1,
    }}
  >
    +
  </Box> */}
</Stack>

        {/* <Stack sx={{flexDirection:"row", width:"15%", height:"100%", justifyContent:"end", gap:1, alignItems:"center", cursor:"pointer"}}>

        <Box sx={{bgcolor:"#181823", width:"30px", height:"30px", display:"flex", justifyContent:"center", alignItems:"center", borderRadius:1, color:"#a9a9b8"}}>
        <ContentCopyRoundedIcon sx={{width:"20px", height:"20px"}}/>
        </Box>

        <Box onClick={deleteCanvas} sx={{bgcolor:"#181823", width:"30px", height:"30px", display:"flex", justifyContent:"center", alignItems:"center", borderRadius:1, color:"#a9a9b8"}}>
          <DeleteIcon sx={{width:"20px", height:"20px"}}/>
        </Box>
        
        </Stack> */}

    </Box>
    </>
  )
}
