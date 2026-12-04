
import { Card, CardBody, CardFooter, Button, Chip } from "@heroui/react";
import { Star, Play, Trash2, Pencil } from "lucide-react";

export default function MovieCard({
    movie,
    isAdmin,
    onSelect,
    onEdit,
    onDelete,
}) {
    return (
        <div onClick={() => onSelect(movie)} className="cursor-pointer">
            <Card
                shadow="none"
                className="bg-white/[0.07] backdrop-blur-2xl border border-white/15 hover:border-purple-300/40 hover:bg-white/[0.11] hover:-translate-y-1.5 transition-all duration-300 rounded-2xl overflow-hidden shadow-xl shadow-black/30"
            >
                {/* ১. ছবির অংশ */}
                <CardBody className="p-0 relative overflow-hidden">
                    <img
                        src={movie.poster}
                        alt={movie.title}
                        className="w-full h-72 object-cover"
                    />

                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/80 to-transparent pointer-events-none" />

                    <Chip
                        size="sm"
                        variant="flat"
                        className="absolute top-3 left-3 bg-slate-950/60 backdrop-blur-md border border-white/15 text-purple-200 font-medium"
                    >
                        {movie.category}
                    </Chip>

                    {isAdmin && (
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="absolute top-3 right-3 flex items-center gap-1.5"
                        >
                            <Button
                                isIconOnly
                                size="sm"
                                variant="flat"
                                aria-label="Edit movie"
                                onPress={() => onEdit(movie)}
                                className="bg-slate-950/65 hover:bg-purple-500/80 text-purple-200 hover:text-white border border-white/15 backdrop-blur-md rounded-full"
                            >
                                <Pencil className="w-3.5 h-3.5" />
                            </Button>

                            <Button
                                isIconOnly
                                size="sm"
                                variant="flat"
                                aria-label="Delete movie"
                                onPress={() => onDelete(movie.id)}
                                className="bg-slate-950/65 hover:bg-rose-500/80 text-rose-200 hover:text-white border border-white/15 backdrop-blur-md rounded-full"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                        </div>
                    )}
                </CardBody>

                {/* ২. নাম, রেটিং এবং Watch Now বাটন */}
                <CardFooter className="flex flex-col items-start gap-2.5 p-4">
                    <h3 className="font-bold text-base text-white line-clamp-1">
                        {movie.title}
                    </h3>

                    <div className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span>{movie.rating} / 10</span>
                    </div>

                    <Button
                        as="a"
                        href={movie.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        fullWidth
                        radius="xl"
                        className="mt-1 bg-purple-400/20 hover:bg-purple-500 text-purple-200 hover:text-white border border-purple-300/30 font-semibold backdrop-blur-md transition-all"
                        startContent={<Play className="w-4 h-4 fill-current" />}
                    >
                        Watch Now
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}