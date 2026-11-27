
import "./index.css";
import {BrowserRouter, Routes, Route} from "react-router";
//importing the appbar custom component
import {AppBar} from "./components/AppBar"


export function App() {
  return (
    <>
      <AppBar />

      <BrowserRouter>
        <Routes>
          <Route path="./signin" element={<div>Signin Page</div>} />
          <Route path="./signup" element={<div>Signup Page</div>} />
          <Route path="./landing" element={<div>Landing Page</div>} />
          <Route path="./imagecreator" element={<div>ImageCreator Page</div>} />
          <Route path="./videocreator" element={<div>VideoCreator Page</div>} />
          <Route path="./dashboard" element={<div>Dashboard Page</div>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
