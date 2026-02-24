import {Box,Typography,Button,AppBar,Toolbar
} from "@mui/material";
import { useNavigate } from "react-router";

const Navbar = () => {
    const navigate =useNavigate();
  return (
    <AppBar position="static" sx={{ background: "#020617", boxShadow: "none" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" fontWeight={600} onClick={()=>navigate("/")}>
            Task Dashboard
          </Typography>

          <Box>
            <Button color="inherit" onClick={() => navigate("/")}>
              Home
            </Button>

            <Button color="inherit" onClick={() => navigate("/add-task")}>
              Add Task
            </Button>
          </Box>
        </Toolbar>
      </AppBar> 
  )
}

export default Navbar