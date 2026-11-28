
import React, { useState } from "react";
import "./App.css";
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Robotic from "./component/main";
import Home from "./component/home";

function Simulator(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/main" element={<Robotic/>}/>
      </Routes></BrowserRouter>
  )
}
export default Simulator;