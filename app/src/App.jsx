import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import TapCounter from './pages/TapCounter.jsx'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<TapCounter />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
