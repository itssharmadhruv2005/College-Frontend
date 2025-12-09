import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./login.jsx";
// import Signup from "./Signup";
import "./index.css";
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      {/* <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} /> */}
      <Route path="/events" element={<App />} />
    </Routes>
  </BrowserRouter>
);