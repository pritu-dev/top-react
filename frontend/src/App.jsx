import React from 'react';
import { Routes,Route } from 'react-router-dom';
import Images from './Images';
import Show from './Show';
import Edit from './Edit';
import Send from './Send';
import Delete from './Delete';
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Images />}></Route>
        <Route path="/show" element={<Show />}></Route>
        <Route path ="/edit/:id" element={<Edit/>}></Route>
        <Route path="/send" element={<Send />}></Route>
        <Route path="/delete" element={<Delete />}></Route>
      </Routes>
    </>
  )
}

export default App;
