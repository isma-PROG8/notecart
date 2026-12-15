import { Routes, Route } from 'react-router'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import ShoppingPage from './pages/ShoppingPage'
import HistoryPage from './pages/HistoryPage'
import NotFoundPage from './pages/NotFoundPage'
import BottomNav from './components/BottomNav'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="p-4 pb-28">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shopping" element={<ShoppingPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}

export default App