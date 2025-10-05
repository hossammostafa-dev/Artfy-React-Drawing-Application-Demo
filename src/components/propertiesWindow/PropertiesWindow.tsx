import { Divider, List, ListItem, Paper, Stack, Typography } from "@mui/material"
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import UpgradeIcon from '@mui/icons-material/Upgrade';
import DeleteIcon from '@mui/icons-material/Delete';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import LockIcon from '@mui/icons-material/Lock';
import WindowIcon from '@mui/icons-material/Window';
import ModeCommentRoundedIcon from '@mui/icons-material/ModeCommentRounded';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import * as fabric  from "fabric";
import deleteActiveShapes from './actions/deleteShapes';
import { duplicateActiveObject } from "./actions/duplicateShape";
import { bringActiveObjectToFront } from "./actions/SortingLayers";
import { bringActiveObjectToForward } from "./actions/SortingLayers";
import { sendActiveObjectToBackward } from "./actions/SortingLayers";
import { lockActiveObject} from "./actions/LockShape";
import { unlockActiveObject} from "./actions/LockShape";
import { groupSelectedObjects} from "./actions/groups";


interface PropertiesWindowProps {
  position: { x: number; y: number };
  canvasRef: React.RefObject<fabric.Canvas>;
}

const PropertiesWindow: React.FC<PropertiesWindowProps> = ({ position, canvasRef}) => {
  return (
    <>
    <Paper sx={{position:"absolute", top:position.y, left: position.x, border: '2px solid rgba(169, 169, 184, 0.25)', borderRadius: '15px', boxShadow:'0 4px 6px rgba(0, 0, 0, 0.1)', zIndex: 1000, width:"200px", backgroundColor:"#181823", padding:"10px" }}>
      <Stack sx={{flexDirection:"column"}}>

        <List sx={{width:"100%", display:"flex", flexDirection:"column", alignItems:"center",gap:0.5 }}>
          
          <ListItem sx={{display:"flex",flexDirection:"row", gap:2, cursor:"pointer", color:"#a9a9b8", ":hover":{bgcolor:"#f6522b", color:"#181823"}, borderRadius:"10px",  width:"100%", height:"35px", justifyContent:"start", alignItems:"center", transition:"all 0.1s"}}
          onClick={()=> {
            if (canvasRef.current) {
              bringActiveObjectToForward(canvasRef.current);
            }
          }}>
          <ArrowForwardIcon sx={{width:"20px", height:"20px", rotate:"270deg"}}/>
          <Typography variant="body2" fontWeight={"bold"}>Bring forward</Typography>
          </ListItem>


          <ListItem sx={{display:"flex",flexDirection:"row", gap:2, cursor:"pointer", color:"#a9a9b8", ":hover":{bgcolor:"#f6522b", color:"#181823"}, borderRadius:"10px",  width:"100%", height:"35px", justifyContent:"start", alignItems:"center", transition:"all 0.1s"}}
          onClick={()=> {
            if (canvasRef.current) {
              bringActiveObjectToFront(canvasRef.current);
            }
          }}>
          <UpgradeIcon sx={{width:"20px", height:"20px"}}/>
          <Typography variant="body2" fontWeight={"bold"}>Bring to front</Typography>
          </ListItem>

          <ListItem sx={{display:"flex",flexDirection:"row", gap:2, cursor:"pointer", color:"#a9a9b8", ":hover":{bgcolor:"#f6522b", color:"#181823"}, borderRadius:"10px",  width:"100%", height:"35px", justifyContent:"start", alignItems:"center", transition:"all 0.1s"}}
           onClick={()=> {
            if (canvasRef.current) {
              sendActiveObjectToBackward(canvasRef.current);
            }
          }}>
          <ArrowForwardIcon sx={{width:"20px", height:"20px", rotate:"90deg"}}/>
          <Typography variant="body2" fontWeight={"bold"}>Send backward</Typography>
          </ListItem>

          <Divider sx={{width:"100%",bgcolor:"#a9a9b8", opacity:0.5}}/>

          <ListItem sx={{display:"flex",flexDirection:"row", gap:2, cursor:"pointer", color:"#a9a9b8", ":hover":{bgcolor:"#f6522b", color:"#181823"}, borderRadius:"10px",  width:"100%", height:"35px", justifyContent:"start", alignItems:"center", transition:"all 0.1s"}}
            onClick={()=> {
            if (canvasRef.current) {
              deleteActiveShapes(canvasRef.current);
            }
          }}>
          <DeleteIcon sx={{width:"20px", height:"20px"}}/>
          <Typography variant="body2" fontWeight={"bold"} textTransform={"capitalize"}>Delete</Typography>
          </ListItem>

          <ListItem sx={{display:"flex",flexDirection:"row", gap:2, cursor:"pointer", color:"#a9a9b8", ":hover":{bgcolor:"#f6522b", color:"#181823"}, borderRadius:"10px",  width:"100%", height:"35px", justifyContent:"start", alignItems:"center", transition:"all 0.1s"}}
          onClick={()=> {
            if (canvasRef.current) {
              duplicateActiveObject(canvasRef.current);
            }
          }}>
          <ContentCopyRoundedIcon sx={{width:"20px", height:"20px"}}/>
          <Typography variant="body2" fontWeight={"bold"} textTransform={"capitalize"}>Duplicate</Typography>
          </ListItem>

          <ListItem sx={{display:"flex",flexDirection:"row", gap:2, cursor:"pointer", color:"#a9a9b8", ":hover":{bgcolor:"#f6522b", color:"#181823"}, borderRadius:"10px",  width:"100%", height:"35px", justifyContent:"start", alignItems:"center", transition:"all 0.1s"}}
          onClick={()=> {
            if (canvasRef.current) {
              lockActiveObject(canvasRef.current);
            }
          }}>
          <LockIcon sx={{width:"20px", height:"20px"}}/>
          <Typography variant="body2" fontWeight={"bold"} textTransform={"capitalize"}>Lock</Typography>
          </ListItem>

          <ListItem sx={{display:"flex",flexDirection:"row", gap:2, cursor:"pointer", color:"#a9a9b8", ":hover":{bgcolor:"#f6522b", color:"#181823"}, borderRadius:"10px",  width:"100%", height:"35px", justifyContent:"start", alignItems:"center", transition:"all 0.1s"}}
          onClick={()=> {
            if (canvasRef.current) {
              unlockActiveObject(canvasRef.current);
            }
          }}>
          <LockOpenIcon sx={{width:"20px", height:"20px"}}/>
          <Typography variant="body2" fontWeight={"bold"} textTransform={"capitalize"}>UnLock</Typography>
          </ListItem>

          <Divider sx={{width:"100%",bgcolor:"#a9a9b8", opacity:0.5}}/>

          <ListItem sx={{display:"flex",flexDirection:"row", gap:2, cursor:"pointer", color:"#a9a9b8", ":hover":{bgcolor:"#f6522b", color:"#181823"}, borderRadius:"10px",  width:"100%", height:"35px", justifyContent:"start", alignItems:"center", transition:"all 0.1s"}}
          onClick={()=> {
            if (canvasRef.current) {
              groupSelectedObjects(canvasRef.current);
            }
          }}>
          < WindowIcon sx={{width:"20px", height:"20px", border:"solid 1px #a9a9b8", borderRadius:"5px"}}/>
          <Typography variant="body2" fontWeight={"bold"} textTransform={"capitalize"}>Group</Typography>
          </ListItem>

          <ListItem sx={{display:"flex",flexDirection:"row", gap:2, cursor:"pointer", color:"#a9a9b8", ":hover":{bgcolor:"#f6522b", color:"#181823"}, borderRadius:"10px",  width:"100%", height:"35px", justifyContent:"start", alignItems:"center", transition:"all 0.1s"}}>
          <WindowIcon sx={{width:"20px", height:"20px"}}/>
          <Typography variant="body2" fontWeight={"bold"} textTransform={"capitalize"}>Ungroup</Typography>
          </ListItem>

          <Divider sx={{width:"100%",bgcolor:"#a9a9b8", opacity:0.5}}/>

          <ListItem sx={{display:"flex",flexDirection:"row", gap:2, cursor:"pointer", color:"#a9a9b8", ":hover":{bgcolor:"#f6522b", color:"#181823"}, borderRadius:"10px",  width:"100%", height:"35px", justifyContent:"start", alignItems:"center", transition:"all 0.1s"}}>
          <ModeCommentRoundedIcon sx={{width:"20px", height:"20px"}}/>
          <Typography variant="body2" fontWeight={"bold"} textTransform={"capitalize"}>Add comment</Typography>
          </ListItem>


        </List>
      </Stack>
    </Paper>
    </>
  )
}

export default PropertiesWindow