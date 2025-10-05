
import { Box } from '@mui/material'
import '../App.css'
import { BottomBar } from '../components/bottomBar/BottomBar'
import Main from '../components/Main'

export const Design = () => {
  return (
    <>
      <Box sx={{ width: '100%', height: '100vh', bgcolor: "#2e2e38", position: "fixed", top: 0, left: 0}}>

        <Main />

        <BottomBar />
        
        </Box>
    </>
  )
}
