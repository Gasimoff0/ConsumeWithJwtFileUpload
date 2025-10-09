import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useAuth } from "../contexts/AuthContext";
import { authService } from "../services/authService";
import { LoginRequest } from "../types";
import { LogIn } from "lucide-react";

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequest>();

  // Əgər artıq login olubsa, products-a yönləndir
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/products", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = async (data: LoginRequest) => {
    setIsLoading(true);
    console.log("=== LOGIN START ===");
    console.log("Sending login request with:", data);

    try {
      console.log("Calling authService.login...");
      const token = await authService.login(data);

      console.log("Got token from API:", token);
      console.log("Token type:", typeof token);
      console.log("Token length:", token?.length);

      if (!token) {
        console.error("❌ No token received from API!");
        toast.error("Login failed - no token received");
        setIsLoading(false);
        return;
      }

      console.log("Calling login() to set user...");
      login(token);

      console.log("Login successful, navigating to /products");
      toast.success("Login successful!");
      navigate("/products");
    } catch (error: any) {
      console.error("=== LOGIN ERROR ===");
      console.error("Error object:", error);
      console.error("Error response:", error.response);
      console.error("Error message:", error.message);
      toast.error(
        error.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setIsLoading(false);
      console.log("=== LOGIN END ===");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="card max-w-md w-full">
        <div className="flex items-center justify-center mb-6">
          <LogIn className="w-12 h-12 text-primary-600" />
        </div>
        <h2 className="text-3xl font-bold text-center mb-8">Login</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              {...register("username", { required: "Username is required" })}
              className="input-field"
              placeholder="Enter your username"
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              {...register("password", { required: "Password is required" })}
              className="input-field"
              placeholder="Enter your password"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Register here
            </Link>
          </p>
        </div>

        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-600 text-center">
            <strong>Admin credentials:</strong> username: <code>admin</code>,
            password: <code>admin123</code>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
