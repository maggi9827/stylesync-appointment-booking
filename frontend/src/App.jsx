import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/customer/Home';
import BookStaff from './pages/customer/BookStaff';
import ConfirmBooking from './pages/customer/ConfirmBooking';
import SuccessBooking from './pages/customer/SuccessBooking';
import ProviderLayout from './components/ProviderLayout';
import Appointments from './pages/provider/Appointments';
import Dashboard from './pages/provider/Dashboard';
import Services from './pages/provider/Services';
import Staff from './pages/provider/Staff';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<><Navbar /><Home /></>} />
        <Route path="/book" element={<><Navbar /><BookStaff /></>} />
        <Route path="/confirm" element={<><Navbar /><ConfirmBooking /></>} />
        <Route path="/success" element={<><Navbar /><SuccessBooking /></>} />

        <Route path="/provider" element={<ProviderLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="services" element={<Services />} />
          <Route path="staff" element={<Staff />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
