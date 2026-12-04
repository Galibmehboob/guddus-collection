
import {
    Modal,
    ModalContent,
    ModalBody,
    Button,
    Chip,
} from "@heroui/react";
import { Star, Play, X, Clock } from "lucide-react";


export default function MovieDetailModal({ movie, isOpen, onClose }) {
    if (!movie) return null;
    const hasLink = Boolean(movie.watchUrl && movie.watchUrl.trim());

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            placement="center"
            size="2xl"
            backdrop="blur"
            hideCloseButton
            classNames={{
                base: "bg-slate-900/80 backdrop-blur-2xl border border-white/15 text-slate-100 shadow-2xl overflow-hidden",
            }}
        >
            <ModalContent>
                <ModalBody className="p-0 relative">
                    {/* ক্লোজ বাটন */}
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

                        {/* ডান দিকে টাইটেল, ডেসক্রিপশন, রেটিং ও Watch Now */}
                        <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-5">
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
                                        : "এই মুভিটির জন্য কোনো ডেসক্রিপশন যোগ করা হয়নি।"}
                                </p>
                            </div>

                            <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                                <div className="flex items-center gap-2 text-base font-semibold text-slate-200">
                                    <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                                    <span>{movie.rating} / 10</span>
                                </div>

                                {hasLink ? (
                                    <Button
                                        as="a"
                                        href={movie.watchUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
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