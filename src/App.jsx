import { BrowserRouter, Route, Routes } from "react-router"
import AddTask from "./Pages/AddTask"
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import Home from "./Pages/Home";
import EditTask from "./Pages/EditTask";
import { Toaster } from "react-hot-toast";
import Navbar from "./Component/Navbar";

const App = () => {

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#7c4dff"
    },
    secondary: {
      main: "#00e5ff"
    },
    background: {
      default: "#0f172a",
      paper: "#1e293b"
    }
  },
  shape: {
    borderRadius: 12
  },
  typography: {
    fontFamily: "Poppins, sans-serif"
  }
});

  return (
     <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <BrowserRouter>
         <Toaster  position="bottom-right"
  reverseOrder={false}/>
  <Navbar/>
        <Routes>
              <Route path="/add-task" element={<AddTask/>} />
              <Route path="/" element={<Home/>} />
              <Route path="/edit-task/:id" element={<EditTask/>} />
        </Routes>
        </BrowserRouter>
    </ThemeProvider>
  )
}

export default App