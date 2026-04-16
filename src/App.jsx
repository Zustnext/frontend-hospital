import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import Reception from './pages/Reception';
import NurseDesk from './pages/NurseDesk';
import DoctorDesk from './pages/DoctorDesk';
import Laboratory from './pages/Laboratory';
import Pharmacy from './pages/Pharmacy';
import IPDWards from './pages/IPDWards';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: '12px',
            fontSize: '14px',
          },
        }}
      />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/reception" element={<Reception />} />
          <Route path="/nurse" element={<NurseDesk />} />
          <Route path="/doctor" element={<DoctorDesk />} />
          <Route path="/laboratory" element={<Laboratory />} />
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/ipd" element={<IPDWards />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
