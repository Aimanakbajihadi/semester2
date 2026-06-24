import { BrowserRouter , Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import './App.css';
import Dashboard from './pages/Dashboard';
import FormBooks from './pages/FormBooks';


function App() {
  return (
    <BrowserRouter>
       <nav style={{ padding: '20px', background: '#f0f0f0', marginBottom: '20px' }}>
        <h2>Perpustakaan SMK</h2>
        <Link to="/" style={{ marginRight: '15px' }}>Beranda Pembaca</Link>
        <Link to="/dashboard">Dashboard Admin</Link>
      </nav>


           
      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tambah-buku" element={<FormBooks />} />
          <Route path="/edit-buku/:id" element={<FormBooks />} />
        </Routes>
      </div>


    </BrowserRouter>
    
  );
}

export default App;
