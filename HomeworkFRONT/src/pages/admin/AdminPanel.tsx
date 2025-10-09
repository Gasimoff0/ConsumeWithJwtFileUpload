import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { productService } from '../../services/productService';
import { categoryService } from '../../services/categoryService';
import { Send, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface TestResult {
  endpoint: string;
  method: string;
  status: 'success' | 'error' | 'loading';
  message: string;
  response?: any;
  error?: any;
}

const AdminPanel = () => {
  const { user } = useAuth();
  const [results, setResults] = useState<TestResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const addResult = (result: TestResult) => {
    setResults((prev) => [...prev, result]);
  };

  const clearResults = () => {
    setResults([]);
  };

  const testEndpoint = async (
    name: string,
    method: string,
    endpoint: string,
    testFn: () => Promise<any>
  ) => {
    const resultId = `${method}-${endpoint}`;
    addResult({
      endpoint: name,
      method,
      status: 'loading',
      message: 'Testing...',
    });

    try {
      const response = await testFn();
      const lastIndex = results.length;
      setResults((prev) => {
        const newResults = [...prev];
        newResults[lastIndex] = {
          endpoint: name,
          method,
          status: 'success',
          message: 'Success',
          response: response,
        };
        return newResults;
      });
    } catch (error: any) {
      const lastIndex = results.length;
      setResults((prev) => {
        const newResults = [...prev];
        newResults[lastIndex] = {
          endpoint: name,
          method,
          status: 'error',
          message: error.response?.data?.message || error.message || 'Request failed',
          error: error.response?.data || error,
        };
        return newResults;
      });
    }
  };

  const runAllTests = async () => {
    setIsLoading(true);
    clearResults();

    try {
      // Test Product Endpoints
      await testEndpoint('Get All Products', 'GET', '/api/Products', () =>
        productService.getAll()
      );

      // Test Category Endpoints
      await testEndpoint('Get All Categories', 'GET', '/api/Categories', () =>
        categoryService.getAll()
      );

      // Test Admin Product Create (Mock)
      await testEndpoint('Create Product (Admin)', 'POST', '/api/Products', async () => {
        // Bu test üçün mock data - real yaratmaq istəmirsinizsə
        throw new Error('Test endpoint - actual creation disabled');
      });

      // Test Admin Category Create (Mock)
      await testEndpoint('Create Category (Admin)', 'POST', '/api/Categories', async () => {
        throw new Error('Test endpoint - actual creation disabled');
      });

      toast.success('All tests completed');
    } catch (error) {
      toast.error('Error running tests');
    } finally {
      setIsLoading(false);
    }
  };

  const testProductEndpoints = async () => {
    setIsLoading(true);
    clearResults();

    await testEndpoint('GET /api/Products', 'GET', '/api/Products', () =>
      productService.getAll()
    );

    setIsLoading(false);
  };

  const testCategoryEndpoints = async () => {
    setIsLoading(true);
    clearResults();

    await testEndpoint('GET /api/Categories', 'GET', '/api/Categories', () =>
      categoryService.getAll()
    );

    setIsLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Admin Panel - API Test</h1>
        <p className="text-gray-600">
          Test authorized endpoints və API əlaqələrini yoxlayın
        </p>
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm">
            <strong>Current User:</strong> {user?.username} ({user?.role})
          </p>
        </div>
      </div>

      {/* Test Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <button
          onClick={testProductEndpoints}
          disabled={isLoading}
          className="btn-primary flex items-center justify-center space-x-2 py-4"
        >
          <Send className="w-5 h-5" />
          <span>Test Products API</span>
        </button>

        <button
          onClick={testCategoryEndpoints}
          disabled={isLoading}
          className="btn-primary flex items-center justify-center space-x-2 py-4"
        >
          <Send className="w-5 h-5" />
          <span>Test Categories API</span>
        </button>

        <button
          onClick={runAllTests}
          disabled={isLoading}
          className="bg-green-600 text-white px-4 py-4 rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center justify-center space-x-2"
        >
          <Send className="w-5 h-5" />
          <span>Run All Tests</span>
        </button>
      </div>

      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold">Test Results</h2>
        {results.length > 0 && (
          <button onClick={clearResults} className="btn-secondary">
            Clear Results
          </button>
        )}
      </div>

      {/* Results */}
      <div className="space-y-4">
        {results.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-500">No tests run yet. Click a button above to start testing.</p>
          </div>
        ) : (
          results.map((result, index) => (
            <div
              key={index}
              className={`card border-l-4 ${
                result.status === 'success'
                  ? 'border-green-500 bg-green-50'
                  : result.status === 'error'
                  ? 'border-red-500 bg-red-50'
                  : 'border-blue-500 bg-blue-50'
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  {result.status === 'loading' && (
                    <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                  )}
                  {result.status === 'success' && (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  )}
                  {result.status === 'error' && (
                    <XCircle className="w-6 h-6 text-red-600" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span
                      className={`px-3 py-1 rounded text-sm font-medium ${
                        result.method === 'GET'
                          ? 'bg-blue-100 text-blue-700'
                          : result.method === 'POST'
                          ? 'bg-green-100 text-green-700'
                          : result.method === 'PUT'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {result.method}
                    </span>
                    <h3 className="text-lg font-semibold">{result.endpoint}</h3>
                  </div>

                  <p
                    className={`mb-2 ${
                      result.status === 'error' ? 'text-red-700' : 'text-gray-700'
                    }`}
                  >
                    {result.message}
                  </p>

                  {result.response && (
                    <details className="mt-3">
                      <summary className="cursor-pointer text-sm font-medium text-gray-600 hover:text-gray-800">
                        View Response Data
                      </summary>
                      <pre className="mt-2 p-3 bg-white rounded border overflow-x-auto text-xs">
                        {JSON.stringify(result.response, null, 2)}
                      </pre>
                    </details>
                  )}

                  {result.error && (
                    <details className="mt-3">
                      <summary className="cursor-pointer text-sm font-medium text-red-600 hover:text-red-800">
                        View Error Details
                      </summary>
                      <pre className="mt-2 p-3 bg-white rounded border overflow-x-auto text-xs text-red-700">
                        {JSON.stringify(result.error, null, 2)}
                      </pre>
                    </details>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* API Documentation */}
      <div className="mt-12 card bg-gray-50">
        <h2 className="text-2xl font-bold mb-4">Available Endpoints</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2 text-green-700">Auth Endpoints (Public)</h3>
            <ul className="space-y-1 text-sm">
              <li><span className="font-mono bg-blue-100 px-2 py-1 rounded">POST</span> /api/Auth/register - Register user</li>
              <li><span className="font-mono bg-blue-100 px-2 py-1 rounded">POST</span> /api/Auth/login - Login (get JWT token)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2 text-blue-700">Product Endpoints</h3>
            <ul className="space-y-1 text-sm">
              <li><span className="font-mono bg-green-100 px-2 py-1 rounded">GET</span> /api/Products - Get all products (Authorized)</li>
              <li><span className="font-mono bg-green-100 px-2 py-1 rounded">GET</span> /api/Products/:id - Get product by ID (Authorized)</li>
              <li><span className="font-mono bg-yellow-100 px-2 py-1 rounded">POST</span> /api/Products - Create product (Admin only)</li>
              <li><span className="font-mono bg-orange-100 px-2 py-1 rounded">PUT</span> /api/Products/:id - Update product (Admin only)</li>
              <li><span className="font-mono bg-red-100 px-2 py-1 rounded">DELETE</span> /api/Products/:id - Delete product (Admin only)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2 text-purple-700">Category Endpoints</h3>
            <ul className="space-y-1 text-sm">
              <li><span className="font-mono bg-green-100 px-2 py-1 rounded">GET</span> /api/Categories - Get all categories (Authorized)</li>
              <li><span className="font-mono bg-green-100 px-2 py-1 rounded">GET</span> /api/Categories/:id - Get category by ID (Authorized)</li>
              <li><span className="font-mono bg-yellow-100 px-2 py-1 rounded">POST</span> /api/Categories - Create category (Admin only)</li>
              <li><span className="font-mono bg-orange-100 px-2 py-1 rounded">PUT</span> /api/Categories/:id - Update category (Admin only)</li>
              <li><span className="font-mono bg-red-100 px-2 py-1 rounded">DELETE</span> /api/Categories/:id - Delete category (Admin only)</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-sm text-yellow-800">
            <strong>⚠️ Qeyd:</strong> JWT Token müddəti 10 dəqiqədir. Token expire olduqda yenidən login etməlisiniz.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
