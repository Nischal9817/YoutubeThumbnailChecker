import React, { useState } from 'react';
import './App.css';

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Register from './pages/Register';
import Login from "./pages/Login"
import DragAndDropBox from './Main';

const App = () => {

  return (
<>
<BrowserRouter>
<Routes>
  <Route path='/' element={<Register />} />
  <Route path='/login' element={<Login />} />

<Route path='/home' element={<DragAndDropBox />} />  
</Routes>
</BrowserRouter>
      
      

    </>

  );
};

export default App;

