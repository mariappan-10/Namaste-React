import { useRouteError, Link } from "react-router";

const Error = () => {
  const err = useRouteError();
  console.error(err);
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <div className="text-9xl mb-4">🍽️</div>
          <h1 className="text-6xl font-bold text-gray-800 mb-4">
            {err.status || 404}
          </h1>
          <h2 className="text-3xl font-semibold text-gray-700 mb-4">
            {err.statusText || "Page Not Found"}
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Oops! It looks like this page doesn't exist or something went wrong.
            {err.data && <span className="block mt-2 text-sm text-gray-500">{err.data}</span>}
          </p>
        </div>

        <div className="space-y-4">
          <Link
            to="/"
            className="inline-block px-8 py-3 bg-swiggy-orange hover:bg-swiggy-dark-orange text-white font-bold rounded-lg transition-colors shadow-md hover:shadow-lg"
          >
            Go Back Home
          </Link>

          <div className="mt-6 text-sm text-gray-500">
            <p>Need help? <Link to="/contact" className="text-swiggy-orange hover:underline">Contact us</Link></p>
          </div>
        </div>

        <div className="mt-12 p-6 bg-white rounded-lg shadow-sm border border-gray-200 text-left">
          <h3 className="font-semibold text-gray-800 mb-2">Common Solutions:</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Check the URL for typos</li>
            <li>• Try refreshing the page</li>
            <li>• Go back to the homepage</li>
            <li>• Contact support if the problem persists</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Error;
