import { Routes, Route, Navigate } from 'react-router-dom';
import AllItems from './pages/AllItems';

export default function App() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<Navigate to="/items" replace />} />
        <Route path="/items" element={<AllItems />} />
        <Route path="/items/new" element={<h1>New Item</h1>} />
        <Route path="/items/:id" element={<h1>Item Detail</h1>} />
        <Route path="/inventory" element={<h1>My Inventory</h1>} />
        <Route path="/login" element={<h1>Log In</h1>} />
        <Route path="/register" element={<h1>Create Account</h1>} />
        <Route path="*" element={<h1>Page not found</h1>} />
      </Routes>
    </main>
  );
}
