import { Routes, Route, Navigate } from 'react-router-dom';
import AllItems from './pages/AllItems';
import Login from './pages/Login';
import Register from './pages/Register';

export default function App() {
  return (
    <main style={{ padding: '0 1rem' }}>
      <Routes>
        <Route path="/" element={<Navigate to="/items" replace />} />
        <Route path="/items" element={<AllItems />} />
        <Route path="/items/new" element={<h1>New Item</h1>} />
        <Route path="/items/:id" element={<h1>Item Detail</h1>} />
        <Route path="/inventory" element={<h1>My Inventory</h1>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<h1>Page not found</h1>} />
      </Routes>
    </main>
  );
}
