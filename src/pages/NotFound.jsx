import { Link } from "react-router-dom";
import Button from "../components/Button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-3 py-20 text-center">
      <p className="text-6xl font-bold text-teal-700">404</p>
      <h1 className="text-xl font-bold">Page not found</h1>
      <p className="text-sm text-slate-500">
        The page you’re looking for doesn’t exist.
      </p>
      <Link to="/">
        <Button>Back to home</Button>
      </Link>
    </div>
  );
}
