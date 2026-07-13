export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <h1 className="text-7xl font-bold text-blue-600">404</h1>

      <h2 className="text-3xl font-bold mt-4">Page Not Found</h2>

      <p className="text-gray-600 mt-3">
        Sorry, the page you are looking for does not exist.
      </p>

      <a
        href="/"
        className="
        mt-6
        bg-blue-600
        text-white
        px-6
        py-3
        rounded-lg
        hover:bg-blue-700
        "
      >
        Go Home
      </a>
    </div>
  );
}
