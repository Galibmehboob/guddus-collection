
import { Card, CardBody, CardFooter, Button, Chip } from "@heroui/react";
import { Star, Play, Trash2, Pencil, Clock } from "lucide-react";

export default function MovieCard({
    movie,
    isAdmin,
    onSelect,
    onEdit,
    onDelete,
}) {
    const isSeries = movie.category === "Web Series";
    const hasEpisodeLink =
        isSeries &&
        movie.seasons?.some((s) =>
            s.episodes?.some((ep) => ep.url && ep.url.trim())
        );
    const hasLink = isSeries
        ? hasEpisodeLink
        : Boolean(movie.watchUrl && movie.watchUrl.trim());

    return (
        <div onClick={() => onSelect(movie)} className="cursor-pointer">
            <Card
                shadow="none"
                className="bg-white/[0.07] backdrop-blur-2xl border border-white/15 hover:border-purple-300/40 hover:bg-white/[0.11] hover:-translate-y-1 transition-all duration-300 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg shadow-black/30"
            >
                <CardBody className="p-0 relative overflow-hidden">
                    <img
                        src={movie.poster}
                        alt={movie.title}
                        className="w-full h-36 sm:h-52 object-cover"
                    />

                    <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-950/80 to-transparent pointer-events-none" />

                    <Chip
                        size="sm"
                        variant="flat"
                        className="absolute top-2 left-2 bg-slate-950/65 backdrop-blur-md border border-white/15 text-purple-200 font-medium text-[10px] sm:text-xs h-5 sm:h-6 px-1.5"
                    >
                        {movie.category}
                    </Chip>

                    {isAdmin && (
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="absolute top-2 right-2 flex items-center gap-1"
                        >
                            <Button
                                isIconOnly
                                size="sm"
                                variant="flat"
                                aria-label="Edit movie"
                                onPress={() => onEdit(movie)}
                                className="w-6 h-6 min-w-6 sm:w-7 sm:h-7 sm:min-w-7 bg-slate-950/70 hover:bg-purple-500/80 text-purple-200 hover:text-white border border-white/15 backdrop-blur-md rounded-full"
                            >
                                <Pencil className="w-3 h-3" />
                            </Button>

                            <Button
                                isIconOnly
                                size="sm"
                                variant="flat"
                                aria-label="Delete movie"
                                onPress={() => onDelete(movie.id)}
                                className="w-6 h-6 min-w-6 sm:w-7 sm:h-7 sm:min-w-7 bg-slate-950/70 hover:bg-rose-500/80 text-rose-200 hover:text-white border border-white/15 backdrop-blur-md rounded-full"
                            >
                                <Trash2 className="w-3 h-3" />
                            </Button>
                        </div>
                    )}
                </CardBody>

                <CardFooter className="flex flex-col items-start gap-1.5 sm:gap-2 p-2.5 sm:p-3.5">
                    <h3 className="font-bold text-xs sm:text-sm text-white line-clamp-1">
                        {movie.title}
                    </h3>

                    <div className="flex items-center gap-1 text-[11px] sm:text-xs font-medium text-slate-300">
                        <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 fill-amber-400" />
                        <span>{movie.rating} / 10</span>
                    </div>

                    {hasLink ? (
                        isSeries ? (
                            <Button
                                onPress={() => onSelect(movie)}
                                size="sm"
                                fullWidth
                                radius="lg"
                                className="mt-0.5 h-7 sm:h-8 text-[11px] sm:text-xs bg-purple-400/20 hover:bg-purple-500 text-purple-200 hover:text-white border border-purple-300/30 font-semibold backdrop-blur-md transition-all"
                                startContent={<Play className="w-3 h-3 fill-current" />}
                            >
                                Watch Now
                            </Button>
                        ) : (
                            <Button
                                as="a"
                                href={movie.watchUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                size="sm"
                                fullWidth
                                radius="lg"
                                className="mt-0.5 h-7 sm:h-8 text-[11px] sm:text-xs bg-purple-400/20 hover:bg-purple-500 text-purple-200 hover:text-white border border-purple-300/30 font-semibold backdrop-blur-md transition-all"
                                startContent={<Play className="w-3 h-3 fill-current" />}
                            >
                                Watch Now
                            </Button>
                        )
                    ) : (
                        <Button
                            isDisabled
                            size="sm"
                            fullWidth
                            radius="lg"
                            className="mt-0.5 h-7 sm:h-8 text-[11px] sm:text-xs bg-white/10 text-amber-200/90 border border-amber-300/25 font-semibold backdrop-blur-md opacity-90"
                            startContent={<Clock className="w-3 h-3" />}
                        >
                            Upcoming
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    );
}