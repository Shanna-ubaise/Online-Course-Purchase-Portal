import { useState, useEffect } from 'react';
import { ShoppingCart, LogOut, Trash2, CreditCard, CheckCircle, BookOpen } from 'lucide-react';
import CourseCard from './CourseCard';

const Dashboard = ({ user, onLogout, api }) => {
  const [courses, setCourses] = useState([]);
  const [cart, setCart] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [activeTab, setActiveTab] = useState('courses');
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    loadCourses();
    loadCart();
    loadEnrollments();
  }, []);

  const loadCourses = async () => {
    const data = await api.getCourses();
    setCourses(data);
  };

  const loadCart = async () => {
    const data = await api.getCart(user.token);
    setCart(data);
  };

  const loadEnrollments = async () => {
    const data = await api.getEnrollments(user.token);
    setEnrollments(data);
  };

  const handleAddToCart = async (courseId) => {
    await api.addToCart(user.token, courseId);
    loadCart();
  };

  const handleRemoveFromCart = async (itemId) => {
    await api.removeFromCart(user.token, itemId);
    loadCart();
  };

  const handlePlaceOrder = async () => {
    const result = await api.placeOrder(user.token);
    if (result.detail === 'Order placed') {
      setOrderSuccess(true);
      setTimeout(() => {
        setOrderSuccess(false);
        setShowCheckout(false);
        loadCart();
        loadEnrollments();
        setActiveTab('enrollments');
      }, 2000);
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + parseFloat(item.course.price), 0);
  const cartCourseIds = cart.map(item => item.course.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <BookOpen className="w-8 h-8 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">LearnHub</h1>
              <p className="text-sm text-gray-600">Welcome, {user.username}!</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setActiveTab('cart')}
              className="relative p-3 hover:bg-gray-100 rounded-lg transition"
            >
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('courses')}
              className={`py-4 px-2 border-b-2 font-medium transition ${
                activeTab === 'courses'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              All Courses
            </button>
            <button
              onClick={() => setActiveTab('cart')}
              className={`py-4 px-2 border-b-2 font-medium transition ${
                activeTab === 'cart'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              Cart ({cart.length})
            </button>
            <button
              onClick={() => setActiveTab('enrollments')}
              className={`py-4 px-2 border-b-2 font-medium transition ${
                activeTab === 'enrollments'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              My Courses
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'courses' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Explore Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map(course => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onAddToCart={handleAddToCart}
                  isInCart={cartCourseIds.includes(course.id)}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'cart' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h2>
            {cart.length === 0 ? (
              <div className="text-center py-16">
                <ShoppingCart className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                <p className="text-xl text-gray-600">Your cart is empty</p>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="bg-white rounded-xl shadow-md p-6 flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-lg flex items-center justify-center">
                          <BookOpen className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-800">{item.course.title}</h3>
                          <p className="text-sm text-gray-600">{item.course.instructor}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="text-xl font-bold text-indigo-600">${item.course.price}</span>
                        <button
                          onClick={() => handleRemoveFromCart(item.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-xl shadow-md p-6 h-fit sticky top-24">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-semibold">${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-indigo-600">${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowCheckout(true)}
                    className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transform transition hover:scale-105"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'enrollments' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">My Enrolled Courses</h2>
            {enrollments.length === 0 ? (
              <div className="text-center py-16">
                <BookOpen className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                <p className="text-xl text-gray-600">No enrolled courses yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {enrollments.map(enrollment => (
                  <div key={enrollment.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="h-48 bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center">
                      <CheckCircle className="w-16 h-16 text-white" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{enrollment.course.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{enrollment.course.description}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Enrolled</span>
                        <span className="text-green-600 font-semibold">Active</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
            {orderSuccess ? (
              <div className="text-center">
                <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
                  <CheckCircle className="w-16 h-16 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Order Successful!</h3>
                <p className="text-gray-600">Your courses have been enrolled</p>
              </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <div className="inline-block p-3 bg-indigo-100 rounded-full mb-4">
                    <CreditCard className="w-8 h-8 text-indigo-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Complete Purchase</h3>
                  <p className="text-gray-600 mt-2">Total: ${cartTotal.toFixed(2)}</p>
                </div>

                <div className="space-y-4">
                  <button
                    onClick={handlePlaceOrder}
                    className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                  >
                    Confirm Payment
                  </button>
                  <button
                    onClick={() => setShowCheckout(false)}
                    className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                  >
                    Cancel
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
