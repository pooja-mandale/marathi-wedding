import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MusicPlayer from './components/MusicPlayer'
import Landing from './components/Landing'
import Invitation from './components/Invitation'

const App = () => {
  return (
    <BrowserRouter>
      <MusicPlayer />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/invite" element={<Invitation />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
