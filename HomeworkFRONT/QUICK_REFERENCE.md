# Quick Reference Guide

## 🚀 Quick Start (After Installing Node.js)

```powershell
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser at http://localhost:3000
```

## 🔐 Default Admin Login

- **URL**: http://localhost:3000/login
- **Username**: `admin`
- **Password**: `admin123`

## 📋 Common Commands

```powershell
# Development
npm run dev              # Start dev server (http://localhost:3000)

# Build
npm run build            # Build for production
npm run preview          # Preview production build

# Code Quality
npm run lint             # Check for code issues
```

## 🌐 Available Routes

### Public Routes (Anyone can access)
- `/` - Redirects to /products
- `/login` - Login page
- `/register` - Registration page
- `/products` - Browse all products
- `/products/:id` - View product details
- `/categories` - Browse categories

### Admin Routes (Admin only)
- `/admin/products` - Manage products (CRUD)
- `/admin/categories` - Manage categories (CRUD)

## 🔌 API Endpoints Reference

### Base URL
```
https://localhost:7044
```

### Auth
```
POST /api/Auth/register
POST /api/Auth/login
```

### Products (Public GET, Admin CUD)
```
GET    /api/Products
GET    /api/Products/{id}
POST   /api/Products           # Admin only
PUT    /api/Products/{id}      # Admin only
DELETE /api/Products/{id}      # Admin only
```

### Categories (Public GET, Admin CUD)
```
GET    /api/Categories
GET    /api/Categories/{id}
POST   /api/Categories         # Admin only
PUT    /api/Categories/{id}    # Admin only
DELETE /api/Categories/{id}    # Admin only
```

## 📁 Project Structure Overview

```
src/
├── components/        # Reusable UI components
├── pages/            # Route pages
│   └── admin/        # Admin-only pages
├── contexts/         # React contexts
├── services/         # API service layer
├── types/            # TypeScript types
└── config/           # Configuration
```

## 🎯 Key Features

✅ JWT Authentication with auto-expiration handling  
✅ Role-based access control (Admin/User)  
✅ Product browsing and filtering by category  
✅ Admin CRUD for products with image upload  
✅ Admin CRUD for categories  
✅ Responsive design (mobile, tablet, desktop)  
✅ Toast notifications for user feedback  
✅ Loading states and error handling  
✅ Type-safe with TypeScript  

## 🔧 Configuration

### Change API URL
Edit `src/config/constants.ts`:
```typescript
export const API_BASE_URL = 'https://localhost:7044';
```

### Change Port
Edit `vite.config.ts`:
```typescript
server: {
  port: 3000,  // Change this
}
```

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Node.js not found | Install from nodejs.org |
| Port in use | Vite auto-selects next port |
| API connection fails | Check API is running at https://localhost:7044 |
| Build errors | Delete node_modules, run npm install again |
| Type errors | Run npm install to get latest types |

## 📦 Dependencies

### Core
- react + react-dom
- typescript
- vite

### Routing & State
- react-router-dom
- react-hook-form

### HTTP & API
- axios

### UI & Styling
- tailwindcss
- react-hot-toast
- lucide-react

## 💡 Tips

1. **Use the browser DevTools** - Check Network tab for API calls
2. **Check Console** - Look for errors and warnings
3. **Token Expiration** - JWT expires after 10 minutes, login again
4. **Image Upload** - Supported formats: jpg, png, gif, webp
5. **HTTPS Warning** - Accept localhost SSL certificate in browser

## 📚 Documentation Files

- `README.md` - Full project documentation
- `GETTING_STARTED.md` - Detailed setup guide
- `QUICK_REFERENCE.md` - This file!
- `.github/copilot-instructions.md` - Project tracking

## 🎨 Tailwind CSS Classes Used

Common utility classes in this project:
- `btn-primary` - Primary button
- `btn-secondary` - Secondary button
- `btn-danger` - Danger/delete button
- `input-field` - Form input field
- `card` - Card container

## 🔐 Security Notes

- JWT tokens stored in localStorage
- Tokens auto-attached to requests via Axios interceptors
- Admin routes protected with PrivateRoute component
- Auto-redirect to login on 401 responses

---

**Need more help?** Check README.md or GETTING_STARTED.md
