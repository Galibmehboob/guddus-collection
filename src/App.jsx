import { useState, useEffect } from "react";
import { Film } from "lucide-react";
import BackgroundSlideshow from "./components/BackgroundSlideshow";
import NavbarHeader from "./components/NavbarHeader";
import MovieCard from "./components/MovieCard";
import AddMovieModal from "./components/AddMovieModal";
import AdminLoginModal from "./components/AdminLoginModal";
import { INITIAL_MOVIES } from "./data/initialMovies";

const STORAGE_KEY = "guddus_collections_movies";
const ADMIN_SESSION_KEY = "guddus_collections_admin";

export default function App() {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_MOVIES;
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
  });

  const [selectedCategory, setSelectedCategory] = useState("All Movies");
  const [isMovieModalOpen, setIsMovieModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
  }, [movies]);

  const handleLoginSuccess = () => {
    setIsAdmin(true);
    sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
  };

  const handleLogout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  };

  const handleOpenAddModal = () => {
    setEditingMovie(null);
    setIsMovieModalOpen(true);
  };

  const handleOpenEditModal = (movie) => {
    setEditingMovie(movie);
    setIsMovieModalOpen(true);
  };

  const handleSaveMovie = (movieData) => {
    if (editingMovie) {
      setMovies((prev) =>
        prev.map((m) => (m.id === movieData.id ? movieData : m))
      );
    } else {
      setMovies((prev) => [movieData, ...prev]);
    }
    setSelectedCategory(movieData.category);
    setEditingMovie(null);
  };

  const handleDeleteMovie = (id) => {
    setMovies((prev) => prev.filter((movie) => movie.id !== id));
  };

  const filteredMovies =
    selectedCategory === "All Movies"
      ? movies
      : movies.filter((movie) => movie.category === selectedCategory);

  return (
    <div className="dark min-h-screen relative text-slate-100">
      {/* পেছনের পরিবর্তনশীল ঝাপসা ওয়ালপেপার */}
      <BackgroundSlideshow />

      {/* মূল কন্টেন্ট (ব্যাকগ্রাউন্ডের ওপরে থাকবে) */}
      <div className="relative z-10">
        <NavbarHeader
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenAddModal={handleOpenAddModal}
          isAdmin={isAdmin}
          onOpenLoginModal={() => setIsLoginModalOpen(true)}
          onLogout={handleLogout}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">
                {selectedCategory}
              </h1>
              <p className="text-sm text-purple-200/75 mt-0.5">
                মোট {filteredMovies.length}টি আইটেম রয়েছে
              </p>
            </div>
          </div>

          {filteredMovies.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-white/[0.06] backdrop-blur-xl rounded-2xl border border-white/15">
              <Film className="w-12 h-12 text-purple-300/50 mb-3" />
              <p className="text-slate-200 font-medium">
                এই ক্যাটাগরিতে এখনো কোনো মুভি যোগ করা হয়নি।
              </p>
              <p className="text-sm text-slate-400 mt-1">
                {isAdmin
                  ? 'উপরের "Add Movie" বাটনে ক্লিক করে নতুন মুভি যোগ করুন।'
                  : "অ্যাডমিন লগইন করে নতুন মুভি যোগ করতে পারবেন।"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isAdmin={isAdmin}
                  onEdit={handleOpenEditModal}
                  onDelete={handleDeleteMovie}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      <AddMovieModal
        key={editingMovie?.id || "new"}
        isOpen={isMovieModalOpen}
        onClose={() => {
          setIsMovieModalOpen(false);
          setEditingMovie(null);
        }}
        onSaveMovie={handleSaveMovie}
        editingMovie={editingMovie}
      />

      <AdminLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}