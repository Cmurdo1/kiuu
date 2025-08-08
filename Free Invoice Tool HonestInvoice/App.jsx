import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, createContext, useContext } from 'react'
import './App.css'

// Components
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import InvoiceList from './components/InvoiceList'
import InvoiceCreator from './components/InvoiceCreator'
import ClientList from './components/ClientList'
import Settings from './components/Settings'
import LandingPage from './components/LandingPage'

// Context for global state
const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

function App() {
  const [user, setUser] = useState(null)
  const [invoices, setInvoices] = useState([])
  const [clients, setClients] = useState([])
  const [settings, setSettings] = useState({
    companyName: '',
    companyEmail: '',
    companyAddress: '',
    companyPhone: '',
    currency: 'USD',
    taxRate: 0,
    invoicePrefix: 'INV-',
    nextInvoiceNumber: 1
  })

  const contextValue = {
    user,
    setUser,
    invoices,
    setInvoices,
    clients,
    setClients,
    settings,
    setSettings
  }

  return (
    <AppContext.Provider value={contextValue}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          {user ? (
            <div className="flex">
              <Sidebar />
              <div className="flex-1 flex flex-col">
                <Header />
                <main className="flex-1 p-6">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/invoices" element={<InvoiceList />} />
                    <Route path="/invoices/new" element={<InvoiceCreator />} />
                    <Route path="/invoices/edit/:id" element={<InvoiceCreator />} />
                    <Route path="/clients" element={<ClientList />} />
                    <Route path="/settings" element={<Settings />} />
                  </Routes>
                </main>
              </div>
            </div>
          ) : (
            <Routes>
              <Route path="*" element={<LandingPage />} />
            </Routes>
          )}
        </div>
      </Router>
    </AppContext.Provider>
  )
}

export default App

