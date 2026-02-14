import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { useSettingsStore } from '@/store/useSettingsStore'
import BottomNav from '@/components/layout/BottomNav'
import Home from '@/pages/Home'
import Library from '@/pages/Library'
import Reader from '@/pages/Reader'
import History from '@/pages/History'
import Settings from '@/pages/Settings'

export default function App() {
  const applyTheme = useSettingsStore((s) => s.applyTheme)

  useEffect(() => {
    applyTheme()
  }, [applyTheme])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/library" element={<Library />} />
        <Route path="/reader/:id" element={<Reader />} />
        <Route path="/history" element={<History />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
      <BottomNav />
    </BrowserRouter>
  )
}
