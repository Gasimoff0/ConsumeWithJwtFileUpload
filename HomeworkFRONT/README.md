# E-Commerce Frontend Application

A modern, responsive React TypeScript frontend application for a JWT-authenticated E-Commerce API built with .NET 8.

## 🚀 Features

- **Authentication**
  - User registration and login
  - JWT token-based authentication
  - Admin role management
  - Protected routes

- **Product Management**
  - Browse all products
  - View product details
  - Filter products by category
  - Admin CRUD operations for products
  - Image upload support

- **Category Management**
  - Browse all categories
  - Admin CRUD operations for categories

- **Modern UI/UX**
  - Responsive design with Tailwind CSS
  - Clean and intuitive interface
  - Loading states and error handling
  - Toast notifications

## 🛠️ Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Form Management**: React Hook Form
- **Notifications**: React Hot Toast
- **Icons**: Lucide React

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v18 or higher)
- npm or yarn
- The E-Commerce API running at `https://localhost:7044/`

## 📦 Installation

1. **Install Node.js** (if not already installed)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version` and `npm --version`

2. **Install dependencies**
   ```powershell
   npm install
   ```

## 🏃‍♂️ Running the Application

1. **Start the development server**
   ```powershell
   npm run dev
   ```

2. **Open your browser**
   - The app will automatically open at `http://localhost:3000`

3. **Build for production**
   ```powershell
   npm run build
   ```

4. **Preview production build**
   ```powershell
   npm run preview
   ```

## 🔐 Default Admin Credentials

- **Username**: `admin`
- **Password**: `admin123`

## 📁 Project Structure

```
HomeworkFRONT/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Layout.tsx
│   │   ├── Navbar.tsx
│   │   ├── PrivateRoute.tsx
│   │   └── LoadingSpinner.tsx
│   ├── pages/              # Page components
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Products.tsx
│   │   ├── ProductDetail.tsx
│   │   ├── Categories.tsx
│   │   └── admin/
│   │       ├── AdminProducts.tsx
│   │       └── AdminCategories.tsx
│   ├── contexts/           # React Context providers
│   │   └── AuthContext.tsx
│   ├── services/           # API service layer
│   │   ├── api.ts
│   │   ├── authService.ts
│   │   ├── productService.ts
│   │   └── categoryService.ts
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   ├── config/             # Configuration files
│   │   └── constants.ts
│   ├── App.tsx             # Main App component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── index.html             # HTML template
├── package.json           # Project dependencies
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
└── tailwind.config.js     # Tailwind CSS configuration
```

## 🔌 API Endpoints

The application connects to the following API endpoints:

### Authentication
- `POST /api/Auth/register` - User registration
- `POST /api/Auth/login` - User login (returns JWT token)

### Categories
- `GET /api/Categories` - Get all categories (public)
- `GET /api/Categories/{id}` - Get category by ID (public)
- `POST /api/Categories` - Create category (admin only)
- `PUT /api/Categories/{id}` - Update category (admin only)
- `DELETE /api/Categories/{id}` - Delete category (admin only)

### Products
- `GET /api/Products` - Get all products (public)
- `GET /api/Products/{id}` - Get product by ID (public)
- `POST /api/Products` - Create product with image (admin only)
- `PUT /api/Products/{id}` - Update product with image (admin only)
- `DELETE /api/Products/{id}` - Delete product (admin only)

## 🎨 Key Features Explained

### Authentication Flow
1. User logs in with credentials
2. API returns JWT token (valid for 10 minutes)
3. Token is stored in localStorage
4. Token is automatically attached to all API requests
5. On token expiration, user is redirected to login

### Admin Features
- Only admin users can access `/admin/products` and `/admin/categories`
- Admin can create, update, and delete products and categories
- Product creation/update supports image upload (multipart/form-data)

### Public Features
- Anyone can browse products and categories
- Product detail pages show full information
- Products can be filtered by category

## 🔧 Configuration

To change the API base URL, edit `src/config/constants.ts`:

```typescript
export const API_BASE_URL = 'https://localhost:7044';
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is for educational purposes.

## 👨‍💻 Development Notes

- JWT tokens expire after 10 minutes
- Images are uploaded to `/uploads/` directory on the server
- CORS is enabled for all origins on the API
- All API errors are handled with toast notifications

## 🚨 Troubleshooting

### Port Already in Use
If port 3000 is already in use, Vite will automatically use the next available port.

### API Connection Issues
- Ensure the .NET API is running at `https://localhost:7044/`
- Check for CORS configuration on the API
- Verify SSL certificate is trusted (for HTTPS)

### Build Errors
- Delete `node_modules` and run `npm install` again
- Clear Vite cache: `npm run build -- --force`

---

**Happy Coding! 🎉**
