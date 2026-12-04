import { useState } from "react";
import { Modal, ModalContent, ModalBody, Button, Chip } from "@heroui/react";
import { Star, Play, X, Clock } from "lucide-react";

export default function MovieDetailModal({ movie, isOpen, onClose }) {
    const [selectedSeasonIdx, setSelectedSeasonIdx] = useState(0);

    if (!movie) return null;

    const isSeries =
        movie.category === "Web Series" &&
        Array.isArray(movie.seasons) &&
        movie.seasons.length > 0;

    const hasLink = Boolean(movie.watchUrl && movie.watchUrl.trim());
    const currentSeason = isSeries
        ? movie.seasons[selectedSeasonIdx] || movie.seasons[0]
        : null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={() => {
                setSelectedSeasonIdx(0);
                onClose();
            }}
            placement="center"
            size="2xl"
            backdrop="blur"
            scrollBehavior="inside"
            hideCloseButton
            classNames={{
                base: "bg-slate-900/85 backdrop-blur-2xl border border-white/15 text-slate-100 shadow-2xl overflow-hidden",
            }}
        >
            <ModalContent>
                <ModalBody className="p-0 relative">
                    <Button
                        isIconOnly
                        size="sm"
                        variant="flat"
                        aria-label="Close modal"
                        onPress={onClose}
                        className="absolute top-3 right-3 z-20 bg-slate-950/60 hover:bg-white/20 text-slate-200 border border-white/15 rounded-full backdrop-blur-md"
                    >
                        <X className="w-4 h-4" />
                    </Button>

                    <div className="grid grid-cols-1 sm:grid-cols-12">
                        {/* বাম দিকে ছবি */}
                        <div className="sm:col-span-5 h-72 sm:h-auto min-h-[320px] bg-slate-950">
                            <img
                                src={movie.poster}
                                alt={movie.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* ডান দিকে টাইটেল, ডেসক্রিপশন, রেটিং ও সিজন/এপিসোড */}
                        <div className="sm:col-span-7 min-w-0 p-6 flex flex-col justify-between gap-5">
                            <div>
                                <Chip
                                    size="sm"
                                    variant="flat"
                                    className="bg-purple-400/20 border border-purple-300/30 text-purple-200 font-medium mb-3"
                                >
                                    {movie.category}
                                </Chip>

                                <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                                    {movie.title}
                                </h2>

                                <p className="mt-3 text-sm text-slate-300/90 leading-relaxed">
                                    {movie.description
                                        ? movie.description
                                        : "এই আইটেমটির জন্য কোনো ডেসক্রিপশন যোগ করা হয়নি।"}
                                </p>

                                <div className="flex items-center gap-2 text-base font-semibold text-slate-200 mt-4">
                                    <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                                    <span>{movie.rating} / 10</span>
                                </div>
                            </div>

                            {/* ওয়েব সিরিজ হলে সিজন ও এপিসোডের স্কয়ার বক্স, নাহলে Watch Now / Upcoming */}
                            <div className="pt-4 border-t border-white/10">
                                {isSeries ? (
                                    <div className="flex flex-col gap-3">
                                        {/* সিজন বাটনসমূহ */}
                                        <div className="flex flex-wrap gap-2">
                                            {movie.seasons.map((season, idx) => (
                                                <Button
                                                    key={season.seasonNumber}
                                                    size="sm"
                                                    radius="full"
                                                    variant="flat"
                                                    className={
                                                        idx === selectedSeasonIdx
                                                            ? "h-7 px-3 text-xs bg-purple-500 text-white font-semibold"
                                                            : "h-7 px-3 text-xs bg-white/10 text-slate-300 hover:bg-white/15"
                                                    }
                                                    onPress={() => setSelectedSeasonIdx(idx)}
                                                >
                                                    Season {season.seasonNumber}
                                                </Button>
                                            ))}
                                        </div>

                                        {/* এপিসোডের ছোট স্কয়ার বক্স */}
                                        {/* এপিসোডের ডান-বাম স্ক্রলযোগ্য স্কয়ার বক্স */}
                                        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-purple-400/35 [&::-webkit-scrollbar-thumb]:rounded-full">
                                            {currentSeason?.episodes?.map((ep, idx) => {
                                                const epHasLink = Boolean(ep.url && ep.url.trim());
                                                return epHasLink ? (
                                                    <a
                                                        key={idx}
                                                        href={ep.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="shrink-0 w-16 h-16 flex flex-col items-center justify-center rounded-xl bg-purple-500/25 hover:bg-purple-500 text-purple-100 border border-purple-300/35 font-semibold text-xs transition-all shadow-sm"
                                                    >
                                                        {ep.label || `EP ${idx + 1}`}
                                                    </a>
                                                ) : (
                                                    <div
                                                        key={idx}
                                                        title="Upcoming"
                                                        className="shrink-0 w-16 h-16 flex flex-col items-center justify-center gap-1 rounded-xl bg-white/5 text-amber-200/80 border border-white/10 font-medium text-[11px] cursor-not-allowed"
                                                    >
                                                        <Clock className="w-3.5 h-3.5" />
                                                        <span>{ep.label || `EP ${idx + 1}`}</span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ) : hasLink ? (
                                    <Button
                                        as="a"
                                        href={movie.watchUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        fullWidth
                                        size="lg"
                                        radius="xl"
                                        className="bg-purple-500/85 hover:bg-purple-500 text-white font-semibold shadow-lg shadow-purple-500/25"
                                        startContent={<Play className="w-5 h-5 fill-current" />}
                                    >
                                        Watch Now
                                    </Button>
                                ) : (
                                    <Button
                                        isDisabled
                                        fullWidth
                                        size="lg"
                                        radius="xl"
                                        className="bg-white/10 text-amber-200 border border-amber-300/25 font-semibold opacity-90"
                                        startContent={<Clock className="w-5 h-5" />}
                                    >
                                        Upcoming
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </ModalBody>
            </ModalContent>
        </Modal>
    );
}