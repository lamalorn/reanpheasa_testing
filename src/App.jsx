import { useEffect, useState } from "react";
import "./App.css";
import "./assets/css/style.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Layout from "./module/layout/Layout";
import "bootstrap/dist/css/bootstrap.min.css";
import Homepage from "./module/home/Homepage";

function App() {
  useEffect(() => {
    AOS.init({ duration: 700 });
    AOS.refresh();
  }, []);
  return (
    <>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Homepage />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
