import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/NavBar';
import AllItems from './pages/AllItems';
import Login from './pages/Login';
import Register from './pages/Register';
import ItemDetail from './pages/ItemDetail';
import RequireAuth from './components/RequireAuth';
import MyInventory from './pages/MyInventory';
import NewItem from './pages/NewItem';

export default function App() {
  return (
    <>
      <Navbar />
      <main style={{ padding: '0 1rem' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/items" replace />} />
          <Route path="/items" element={<AllItems />} />
          <Route
            path="/items/new"
            element={
              <RequireAuth>
                <NewItem />
              </RequireAuth>
            }
          />
          <Route path="/items/:id" element={<ItemDetail />} />
          <Route
            path="/inventory"
            element={
              <RequireAuth>
                <MyInventory />
              </RequireAuth>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<h1>Page not found</h1>} />
        </Routes>
      </main>
    </>
  );
}
