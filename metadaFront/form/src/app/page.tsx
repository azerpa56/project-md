'use client'
import { BrowserRouter as Router, Route, Routes} from'react-router-dom'
import SelectCustomer from './components/selectCustomer/page'
import RegisterCustomer from './components/registerCustomer/page'
import Dashboard from './components/dash/page'
import Apps from './components/dash/applications/page'

export default function Home() {  
  return (
    <div>
      <Router>
        <Routes>
        <Route path="/" element={<SelectCustomer />} />
        <Route path="/applications/:appId" element={<Apps />} />
        <Route path="/register" element={<RegisterCustomer />} />
        <Route path="/dash/:customerId" element={<Dashboard />} />
        <Route path="/" element={<Apps />} />
        </Routes>
      </Router>
  </div>
  );
}
