import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/Layout/MainLayout';
import Home from './container/Home';
import AboutPage from './pages/AboutPage';
import ViewCart from './components/ViewCart/ViewCart';
import MyOrders from './components/MyOrders/MyOrders';
import './App.css';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/cart" element={<ViewCart />} />
        <Route path="/my-orders" element={<MyOrders />} />
      </Route>
    </Routes>
  );
}

export default App;
