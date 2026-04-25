import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import GetStarted from './pages/navigation3/GetStarted'
import UnderstandBasics from './pages/navigation3/UnderstandBasics'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/navigation3/get-started" element={<GetStarted />} />
        <Route path="/navigation3/understand-basics" element={<UnderstandBasics />} />
        <Route path="*" element={<Navigate to="/navigation3/get-started" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
