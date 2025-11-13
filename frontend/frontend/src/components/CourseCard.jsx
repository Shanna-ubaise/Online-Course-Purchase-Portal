import { BookOpen } from 'lucide-react';

const CourseCard = ({ course, onAddToCart, isInCart }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition hover:scale-105 hover:shadow-2xl">
      <div className="h-48 bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center">
        <BookOpen className="w-16 h-16 text-white" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">By {course.instructor}</span>
          <span className="text-2xl font-bold text-indigo-600">${course.price}</span>
        </div>
        <button
          onClick={() => onAddToCart(course.id)}
          disabled={isInCart}
          className={`w-full py-3 rounded-lg font-semibold transition ${
            isInCart
              ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
              : 'bg-indigo-600 text-white hover:bg-indigo-700 transform hover:scale-105'
          }`}
        >
          {isInCart ? 'In Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
