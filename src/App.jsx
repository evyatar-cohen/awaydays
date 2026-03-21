import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import GlobePage from './pages/GlobePage'
import ListPage from './pages/ListPage'
import TripPage from './pages/TripPage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col h-svh bg-[#d6e8f5] font-[system-ui]">
        {/* Content area — sits above the fixed bottom nav */}
        <main className="flex-1 overflow-hidden pb-16">
          <Routes>
            <Route path="/" element={<Navigate to="/globe" replace />} />
            <Route path="/globe" element={<GlobePage />} />
            <Route path="/list" element={<ListPage />} />
            <Route path="/trip" element={<TripPage />} />
          </Routes>
        </main>

        <BottomNav />
      </div>
    </BrowserRouter>
  )
}
