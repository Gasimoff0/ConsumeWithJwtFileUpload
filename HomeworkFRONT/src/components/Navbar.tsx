import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ShoppingBag, User, LogOut, Settings, TestTube } from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-primary-600">
            <ShoppingBag className="w-6 h-6" />
            <span>E-Commerce</span>
          </Link>

          <div className="flex items-center space-x-6">
            {isAuthenticated && (
              <>
                <Link to="/products" className="text-gray-700 hover:text-primary-600 transition-colors">
                  Products
                </Link>
                <Link to="/categories" className="text-gray-700 hover:text-primary-600 transition-colors">
                  Categories
                </Link>
              </>
            )}

            {isAdmin && (
              <div className="flex items-center space-x-4">
                <Link
                  to="/admin/panel"
                  className="text-gray-700 hover:text-primary-600 transition-colors flex items-center space-x-1"
                >
                  <TestTube className="w-4 h-4" />
                  <span>Admin Panel</span>
                </Link>
                <Link
                  to="/admin/products"
                  className="text-gray-700 hover:text-primary-600 transition-colors flex items-center space-x-1"
                >
                  <Settings className="w-4 h-4" />
                  <span>Products</span>
                </Link>
                <Link
                  to="/admin/categories"
                  className="text-gray-700 hover:text-primary-600 transition-colors flex items-center space-x-1"
                >
                  <Settings className="w-4 h-4" />
                  <span>Categories</span>
                </Link>
              </div>
            )}

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-gray-700">
                  <User className="w-5 h-5" />
                  <span className="font-medium">{user?.username}</span>
                  {isAdmin && <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">Admin</span>}
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-red-600 hover:text-red-700 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-700 hover:text-primary-600 transition-colors">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
