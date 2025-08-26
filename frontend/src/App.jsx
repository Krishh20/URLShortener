import Home from "./pages/Home.jsx"
import Signup from "./components/Signup.jsx"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login.jsx";
import Navbar from "./components/Navbar.jsx";
import URL from "./components/URL.jsx";
function App() {


  return (
    <>

    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
         <Route path="/dashboard" element={<URL />} />
      </Routes>

    </>
  )
}

export default App
