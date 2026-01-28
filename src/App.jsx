import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './components/ThemeProvider'
import { ToastProvider } from './components/ui/toast'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import DashboardLayout from './layout/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Inventory from './pages/Inventory'
import Sales from './pages/Sales'
import Purchase from './pages/Purchase'
import Prescription from './pages/Prescription'
import Reports from './pages/Reports'
import Footer from './components/ui/Footer'

// Protected Route Component
function ProtectedRoute({ children }) {
  const currentUser = localStorage.getItem('currentUser')
  return currentUser ? children : <Navigate to="/login" />
}

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
          >
            <Route index element={<Dashboard />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="sales" element={<Sales />} />
            <Route path="purchase" element={<Purchase />} />
            <Route path="prescription" element={<Prescription />} />
            <Route path="reports" element={<Reports />} />
          </Route>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </ToastProvider>
    </ThemeProvider>
     
  )
}

export default App
