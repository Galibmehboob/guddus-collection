import { useState, useEffect } from "react";
import { Film, Loader2, Search, Sparkles, Clock } from "lucide-react";
import { Input, Button } from "@heroui/react";
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "./firebase";
import BackgroundSlideshow from "./components/BackgroundSlideshow";
import NavbarHeader from "./components/NavbarHeader";
import MovieCard from "./components/MovieCard";
import AddMovieModal from "./components/AddMovieModal";
import AdminLoginModal from "./components/AdminLoginModal";
import MovieDetailModal from "./components/MovieDetailModal";

const ADMIN_SESSION_KEY = "guddus_collections_admin";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
  });

  const [selectedCategory, setSelectedCategory] = useState("All Movies");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest"); // "newest" | "popular"

  const [isMovieModalOpen, setIsMovieModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    const q = query(collection(db, "movies"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const movieList = snapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...docItem.data(),
      }));
      setMovies(movieList);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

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

  const handleSaveMovie = async (movieData) => {
    if (editingMovie && movieData.id) {
      const movieRef = doc(db, "movies", movieData.id);
      await updateDoc(movieRef, {
        title: movieData.title,
        description: movieData.description,
        rating: movieData.rating,
        category: movieData.category,
        poster: movieData.poster,
        watchUrl: movieData.watchUrl,
        seasons: movieData.seasons || [],
      });
    } else {
      await addDoc(collection(db, "movies"), {
        title: movieData.title,
        description: movieData.description,
        rating: movieData.rating,
        category: movieData.category,
        poster: movieData.poster,
        watchUrl: movieData.watchUrl,
        seasons: movieData.seasons || [],
        createdAt: Date.now(),
      });
    }
    setSelectedCategory(movieData.category);
    setEditingMovie(null);
  };

  const handleDeleteMovie = async (id) => {
    await deleteDoc(doc(db, "movies", id));
  };

  // সার্চ এবং Newest / Popular সর্টিং
  const filteredMovies = movies
    .filter((movie) => {
      const matchesCategory =
        selectedCategory === "All Movies" ||
        movie.category === selectedCategory;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        movie.title?.toLowerCase().includes(q) ||
        movie.description?.toLowerCase().includes(q);

      // Popular সিলেক্ট করলে 8.0+ রেটিং বা রেটিং অনুযায়ী সাজাবে
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "popular") {
        return (parseFloat(b.rating) || 0) - (parseFloat(a.rating) || 0);
      }
      return (b.createdAt || 0) - (a.createdAt || 0);
    });

  return (
    <div className="dark min-h-screen relative text-slate-100">
      <BackgroundSlideshow />

      <div className="relative z-10">
        <NavbarHeader
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenAddModal={handleOpenAddModal}
          isAdmin={isAdmin}
          onOpenLoginModal={() => setIsLoginModalOpen(true)}
          onLogout={handleLogout}
        />

        <main className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-8">
          {/* টাইটেল + সার্চ বার ও Newest/Popular বাটন */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {selectedCategory}
              </h1>
              <p className="text-xs sm:text-sm text-purple-200/75 mt-0.5">
                মোট {filteredMovies.length}টি আইটেম রয়েছে
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
              <Input
                size="sm"
                radius="full"
                isClearable
                placeholder="Search movie or series..."
                value={searchQuery}
                onValueChange={setSearchQuery}
                onClear={() => setSearchQuery("")}
                startContent={<Search className="w-4 h-4 text-purple-300" />}
                className="w-full sm:w-64"
                classNames={{
                  inputWrapper:
                    "h-9 bg-white/[0.08] backdrop-blur-xl border border-white/15 hover:border-purple-300/40",
                }}
              />

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  radius="full"
                  variant="flat"
                  className={
                    sortBy === "newest"
                      ? "h-9 px-3.5 text-xs sm:text-sm bg-purple-500/80 text-white border border-purple-300/40 font-semibold"
                      : "h-9 px-3.5 text-xs sm:text-sm bg-white/[0.08] text-slate-300 border border-white/15"
                  }
                  startContent={<Clock className="w-3.5 h-3.5" />}
                  onPress={() => setSortBy("newest")}
                >
                  Newest
                </Button>

                <Button
                  size="sm"
                  radius="full"
                  variant="flat"
                  className={
                    sortBy === "popular"
                      ? "h-9 px-3.5 text-xs sm:text-sm bg-purple-500/80 text-white border border-purple-300/40 font-semibold"
                      : "h-9 px-3.5 text-xs sm:text-sm bg-white/[0.08] text-slate-300 border border-white/15"
                  }
                  startContent={<Sparkles className="w-3.5 h-3.5" />}
                  onPress={() => setSortBy("popular")}
                >
                  Popular
                </Button>
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-24 text-purple-200">
              <Loader2 className="w-10 h-10 animate-spin mb-3" />
              <p className="text-sm">মুভি লোড হচ্ছে...</p>
            </div>
          ) : filteredMovies.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-white/[0.06] backdrop-blur-xl rounded-2xl border border-white/15">
              <Film className="w-12 h-12 text-purple-300/50 mb-3" />
              <p className="text-slate-200 font-medium">
                কোনো মুভি বা সিরিজ পাওয়া যায়নি।
              </p>
              <p className="text-sm text-slate-400 mt-1">
                সার্চ বা ক্যাটাগরি পরিবর্তন করে দেখুন।
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-5">
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isAdmin={isAdmin}
                  onSelect={(m) => setSelectedMovie(m)}
                  onEdit={handleOpenEditModal}
                  onDelete={handleDeleteMovie}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      <MovieDetailModal
        movie={selectedMovie}
        isOpen={Boolean(selectedMovie)}
        onClose={() => setSelectedMovie(null)}
      />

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