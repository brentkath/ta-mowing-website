import { Home } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="text-center px-4">
        <h1 className="font-display text-8xl md:text-9xl font-bold text-grass leading-none">
          404
        </h1>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-white uppercase mt-4">
          Page Not Found
        </h2>
        <p className="text-white/50 mt-4 max-w-md mx-auto leading-relaxed">
          Sorry, the page you're looking for doesn't exist. It may have been
          moved or deleted.
        </p>
        <button
          onClick={() => setLocation("/")}
          className="inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest bg-grass text-turf-dark px-8 py-3 mt-8 hover:bg-grass-light transition-all duration-200 font-semibold hover:translate-y-[-2px] hover:shadow-lg hover:shadow-grass/20"
        >
          <Home size={18} />
          Go Home
        </button>
      </div>
    </div>
  );
}
