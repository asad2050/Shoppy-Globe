import { Link, useRouteError } from 'react-router-dom';

function NotFound() {
  const error = useRouteError();
  
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <h1 className="text-9xl font-extrabold text-gray-300 mb-4">404</h1>
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Oops! Page Not Found</h2>
      <p className="text-gray-600 mb-8 max-w-md">
        The route you are looking for does not exist or has been moved.
      </p>
      {error && (
        <p className="text-red-500 bg-red-50 p-4 rounded-lg mb-8 border border-red-200">
          <i>{error.statusText || error.message}</i>
        </p>
      )}
      <Link to="/" className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
        Return Home
      </Link>
    </div>
  );
}
export default NotFound;
