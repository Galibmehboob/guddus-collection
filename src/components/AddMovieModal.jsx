import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    Input,
    Textarea,
    Select,
    SelectItem,
} from "@heroui/react";
import {
    Upload,
    Film,
    Star,
    Link as LinkIcon,
    Crop,
    Check,
    X,
    Plus,
    Trash2,
    Layers,
} from "lucide-react";
import { CATEGORIES } from "../data/initialMovies";

const FORM_CATEGORIES = CATEGORIES.filter((cat) => cat !== "All Movies");

const getCroppedImg = (imageSrc, pixelCrop) => {
    return new Promise((resolve) => {
        const image = new Image();
        image.src = imageSrc;
        image.onload = () => {
            const canvas = document.createElement("canvas");
            const MAX_WIDTH = 450;
            const scale =
                pixelCrop.width > MAX_WIDTH ? MAX_WIDTH / pixelCrop.width : 1;

            canvas.width = pixelCrop.width * scale;
            canvas.height = pixelCrop.height * scale;

            const ctx = canvas.getContext("2d");
            ctx.drawImage(
                image,
                pixelCrop.x,
                pixelCrop.y,
                pixelCrop.width,
                pixelCrop.height,
                0,
                0,
                canvas.width,
                canvas.height
            );

            resolve(canvas.toDataURL("image/jpeg", 0.8));
        };
    });
};

const formatUrl = (url) => {
    const trimmed = (url || "").trim();
    if (!trimmed) return "";
    return trimmed.startsWith("http") ? trimmed : `https://${trimmed}`;
};

export default function AddMovieModal({
    isOpen,
    onClose,
    onSaveMovie,
    editingMovie,
}) {
    const [title, setTitle] = useState(editingMovie?.title || "");
    const [description, setDescription] = useState(
        editingMovie?.description || ""
    );
    const [rating, setRating] = useState(editingMovie?.rating || "");
    const [category, setCategory] = useState(
        editingMovie?.category || "English Movie"
    );
    const [watchUrl, setWatchUrl] = useState(editingMovie?.watchUrl || "");
    const [posterPreview, setPosterPreview] = useState(editingMovie?.poster || "");

    // ওয়েব সিরিজের সিজন ও এপিসোড স্টেট
    const [seasons, setSeasons] = useState(
        editingMovie?.seasons?.length
            ? editingMovie.seasons
            : [{ seasonNumber: 1, episodes: [{ label: "EP 1", url: "" }] }]
    );
    const [activeSeasonIdx, setActiveSeasonIdx] = useState(0);

    // ক্রপ করার স্টেট
    const [rawImage, setRawImage] = useState(null);
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");

    const isSeries = category === "Web Series";

    const resetForm = () => {
        setTitle("");
        setDescription("");
        setRating("");
        setCategory("English Movie");
        setWatchUrl("");
        setPosterPreview("");
        setSeasons([{ seasonNumber: 1, episodes: [{ label: "EP 1", url: "" }] }]);
        setActiveSeasonIdx(0);
        setRawImage(null);
        setCrop({ x: 0, y: 0 });
        setZoom(1);
        setError("");
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setError("");

        const reader = new FileReader();
        reader.onload = () => {
            setRawImage(reader.result);
            setCrop({ x: 0, y: 0 });
            setZoom(1);
        };
        reader.readAsDataURL(file);
    };

    const onCropComplete = useCallback((_, croppedPixels) => {
        setCroppedAreaPixels(croppedPixels);
    }, []);

    const handleApplyCrop = async () => {
        if (!rawImage || !croppedAreaPixels) return;
        const croppedBase64 = await getCroppedImg(rawImage, croppedAreaPixels);
        setPosterPreview(croppedBase64);
        setRawImage(null);
    };

    // নতুন সিজন যোগ করা
    const handleAddSeason = () => {
        const nextNum = seasons.length + 1;
        setSeasons((prev) => [
            ...prev,
            { seasonNumber: nextNum, episodes: [{ label: "EP 1", url: "" }] },
        ]);
        setActiveSeasonIdx(seasons.length);
    };

    // সিজন ডিলিট করা (অন্তত ১টি সিজন থাকবে)
    const handleRemoveSeason = (idx) => {
        if (seasons.length <= 1) return;
        const updated = seasons
            .filter((_, i) => i !== idx)
            .map((s, i) => ({ ...s, seasonNumber: i + 1 }));
        setSeasons(updated);
        setActiveSeasonIdx(Math.max(0, idx - 1));
    };

    // এপিসোড যোগ করা
    const handleAddEpisode = () => {
        setSeasons((prev) =>
            prev.map((season, idx) => {
                if (idx !== activeSeasonIdx) return season;
                const nextEp = season.episodes.length + 1;
                return {
                    ...season,
                    episodes: [...season.episodes, { label: `EP ${nextEp}`, url: "" }],
                };
            })
        );
    };

    // এপিসোডের নাম বা লিংক আপডেট করা
    const handleEpisodeChange = (epIdx, field, value) => {
        setSeasons((prev) =>
            prev.map((season, sIdx) => {
                if (sIdx !== activeSeasonIdx) return season;
                return {
                    ...season,
                    episodes: season.episodes.map((ep, eIdx) =>
                        eIdx === epIdx ? { ...ep, [field]: value } : ep
                    ),
                };
            })
        );
    };

    // এপিসোড মুছে ফেলা
    const handleRemoveEpisode = (epIdx) => {
        setSeasons((prev) =>
            prev.map((season, sIdx) => {
                if (sIdx !== activeSeasonIdx) return season;
                if (season.episodes.length <= 1) return season;
                return {
                    ...season,
                    episodes: season.episodes.filter((_, eIdx) => eIdx !== epIdx),
                };
            })
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (rawImage) {
            setError("দয়া করে আগে 'Apply Crop' বাটনে ক্লিক করে ছবিটি সেট করুন।");
            return;
        }

        if (!title.trim() || !rating.trim() || !posterPreview) {
            setError("দয়া করে ছবি আপলোড করুন এবং নাম ও রেটিং পূরণ করুন।");
            return;
        }

        const cleanedSeasons = isSeries
            ? seasons.map((s) => ({
                seasonNumber: s.seasonNumber,
                episodes: s.episodes.map((ep, i) => ({
                    label: ep.label.trim() || `EP ${i + 1}`,
                    url: formatUrl(ep.url),
                })),
            }))
            : [];

        setIsSaving(true);
        try {
            await onSaveMovie({
                id: editingMovie ? editingMovie.id : null,
                title: title.trim(),
                description: description.trim(),
                rating: rating.trim(),
                category,
                poster: posterPreview,
                watchUrl: isSeries ? "" : formatUrl(watchUrl),
                seasons: cleanedSeasons,
            });
            resetForm();
            onClose();
        } catch {
            setError("সেভ করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
        } finally {
            setIsSaving(false);
        }
    };

    const currentSeason = seasons[activeSeasonIdx] || seasons[0];

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            placement="center"
            size="lg"
            backdrop="blur"
            scrollBehavior="inside"
            classNames={{
                base: "bg-slate-900/85 backdrop-blur-2xl border border-white/15 text-slate-100 shadow-2xl",
                header: "border-b border-white/10",
                footer: "border-t border-white/10",
            }}
        >
            <ModalContent>
                <form onSubmit={handleSubmit}>
                    <ModalHeader className="flex items-center gap-2">
                        <Film className="w-5 h-5 text-purple-300" />
                        <span>
                            {editingMovie ? "Edit Movie / Series" : "Add New Movie / Series"}
                        </span>
                    </ModalHeader>

                    <ModalBody className="py-5 gap-4">
                        {error && (
                            <p className="text-xs text-rose-300 bg-rose-500/15 border border-rose-400/25 px-3 py-2 rounded-xl">
                                {error}
                            </p>
                        )}

                        {/* ছবি আপলোড ও ক্রপ সেকশন */}
                        {rawImage ? (
                            <div className="flex flex-col gap-3 p-3 rounded-xl bg-white/5 border border-purple-400/30">
                                <div className="flex items-center justify-between text-xs text-purple-200 font-medium">
                                    <span className="flex items-center gap-1.5">
                                        <Crop className="w-4 h-4" /> ছবিটি নড়িয়ে ও জুম করে ঠিক করুন
                                    </span>
                                </div>

                                <div className="relative w-full h-56 rounded-xl overflow-hidden bg-slate-950">
                                    <Cropper
                                        image={rawImage}
                                        crop={crop}
                                        zoom={zoom}
                                        aspect={4 / 5}
                                        onCropChange={setCrop}
                                        onZoomChange={setZoom}
                                        onCropComplete={onCropComplete}
                                    />
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="text-xs text-slate-300 shrink-0">Zoom:</span>
                                    <input
                                        type="range"
                                        min={1}
                                        max={3}
                                        step={0.05}
                                        value={zoom}
                                        onChange={(e) => setZoom(Number(e.target.value))}
                                        className="w-full accent-purple-400 cursor-pointer"
                                    />
                                </div>

                                <div className="flex justify-end gap-2">
                                    <Button
                                        size="sm"
                                        variant="flat"
                                        className="bg-white/10 text-slate-200"
                                        startContent={<X className="w-3.5 h-3.5" />}
                                        onPress={() => setRawImage(null)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        size="sm"
                                        className="bg-purple-500 text-white font-medium"
                                        startContent={<Check className="w-3.5 h-3.5" />}
                                        onPress={handleApplyCrop}
                                    >
                                        Apply Crop
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                    Movie / Series Poster
                                </label>
                                <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-white/20 rounded-xl cursor-pointer bg-white/5 hover:bg-purple-500/10 hover:border-purple-400/50 transition-colors overflow-hidden">
                                    {posterPreview ? (
                                        <img
                                            src={posterPreview}
                                            alt="Preview"
                                            className="w-full h-full object-contain bg-slate-950"
                                        />
                                    ) : (
                                        <div className="flex flex-col items-center text-slate-400">
                                            <Upload className="w-6 h-6 mb-1.5 text-purple-300" />
                                            <span className="text-xs font-medium">
                                                ছবি আপলোড করতে এখানে ক্লিক করুন
                                            </span>
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImageUpload}
                                    />
                                </label>
                            </div>
                        )}

                        <Input
                            label="Movie / Series Name"
                            placeholder="যেমন: Stranger Things"
                            value={title}
                            onValueChange={setTitle}
                            variant="bordered"
                            classNames={{
                                inputWrapper:
                                    "border-white/15 bg-white/5 hover:border-purple-400/50",
                            }}
                            isRequired
                        />

                        <Textarea
                            label="Description (Optional)"
                            placeholder="ছোট একটি বিবরণ লিখুন (না দিলেও চলবে)"
                            value={description}
                            onValueChange={setDescription}
                            variant="bordered"
                            minRows={2}
                            maxRows={3}
                            classNames={{
                                inputWrapper:
                                    "border-white/15 bg-white/5 hover:border-purple-400/50",
                            }}
                        />

                        <div className="grid grid-cols-2 gap-3">
                            <Select
                                label="Category"
                                selectedKeys={new Set([category])}
                                onSelectionChange={(keys) => {
                                    const selected = Array.from(keys)[0];
                                    if (selected) setCategory(selected);
                                }}
                                variant="bordered"
                                classNames={{
                                    trigger:
                                        "border-white/15 bg-white/5 hover:border-purple-400/50",
                                    popoverContent:
                                        "bg-slate-900/95 backdrop-blur-xl border border-white/15",
                                }}
                            >
                                {FORM_CATEGORIES.map((cat) => (
                                    <SelectItem key={cat}>{cat}</SelectItem>
                                ))}
                            </Select>

                            <Input
                                label="Rating (out of 10)"
                                placeholder="যেমন: 8.7"
                                value={rating}
                                onValueChange={setRating}
                                variant="bordered"
                                startContent={<Star className="w-4 h-4 text-amber-400" />}
                                classNames={{
                                    inputWrapper:
                                        "border-white/15 bg-white/5 hover:border-purple-400/50",
                                }}
                                isRequired
                            />
                        </div>

                        {/* Web Series হলে Season & Episode সেকশন, নাহলে সিঙ্গেল লিংক */}
                        {isSeries ? (
                            <div className="p-3.5 rounded-xl bg-white/5 border border-purple-400/25 flex flex-col gap-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-purple-200 flex items-center gap-1.5">
                                        <Layers className="w-4 h-4" /> Seasons &amp; Episodes
                                    </span>
                                    <Button
                                        size="sm"
                                        variant="flat"
                                        className="h-7 px-2.5 text-xs bg-purple-500/25 text-purple-200 border border-purple-400/30"
                                        startContent={<Plus className="w-3.5 h-3.5" />}
                                        onPress={handleAddSeason}
                                    >
                                        Add Season
                                    </Button>
                                </div>

                                {/* সিজন ট্যাব */}
                                <div className="flex flex-wrap gap-1.5">
                                    {seasons.map((s, idx) => (
                                        <div key={s.seasonNumber} className="flex items-center gap-1">
                                            <Button
                                                size="sm"
                                                radius="full"
                                                variant="flat"
                                                className={
                                                    idx === activeSeasonIdx
                                                        ? "h-7 px-3 text-xs bg-purple-500 text-white font-semibold"
                                                        : "h-7 px-3 text-xs bg-white/10 text-slate-300"
                                                }
                                                onPress={() => setActiveSeasonIdx(idx)}
                                            >
                                                Season {s.seasonNumber}
                                            </Button>
                                            {seasons.length > 1 && idx === activeSeasonIdx && (
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    aria-label="Remove season"
                                                    className="w-6 h-6 min-w-6 text-rose-300 hover:bg-rose-500/20 rounded-full"
                                                    onPress={() => handleRemoveSeason(idx)}
                                                >
                                                    <X className="w-3.5 h-3.5" />
                                                </Button>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* সক্রিয় সিজনের এপিসোড লিস্ট */}
                                <div className="flex flex-col gap-2">
                                    {currentSeason.episodes.map((ep, epIdx) => (
                                        <div key={epIdx} className="flex items-center gap-2">
                                            <Input
                                                size="sm"
                                                aria-label="Episode Name"
                                                placeholder={`EP ${epIdx + 1}`}
                                                value={ep.label}
                                                onValueChange={(val) =>
                                                    handleEpisodeChange(epIdx, "label", val)
                                                }
                                                variant="bordered"
                                                className="w-24 shrink-0"
                                                classNames={{
                                                    inputWrapper: "border-white/15 bg-white/5 h-9",
                                                }}
                                            />
                                            <Input
                                                size="sm"
                                                aria-label="Episode Link"
                                                placeholder="লিংক দিন (ফাঁকা রাখলে Clock/Upcoming)"
                                                value={ep.url}
                                                onValueChange={(val) =>
                                                    handleEpisodeChange(epIdx, "url", val)
                                                }
                                                variant="bordered"
                                                classNames={{
                                                    inputWrapper: "border-white/15 bg-white/5 h-9",
                                                }}
                                            />
                                            {currentSeason.episodes.length > 1 && (
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="flat"
                                                    aria-label="Delete episode"
                                                    className="w-8 h-8 min-w-8 bg-white/5 hover:bg-rose-500/25 text-rose-300"
                                                    onPress={() => handleRemoveEpisode(epIdx)}
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </Button>
                                            )}
                                        </div>
                                    ))}

                                    <Button
                                        size="sm"
                                        variant="flat"
                                        className="mt-1 bg-white/10 hover:bg-purple-500/25 text-purple-200 border border-white/10"
                                        startContent={<Plus className="w-3.5 h-3.5" />}
                                        onPress={handleAddEpisode}
                                    >
                                        Add Episode (Season {currentSeason.seasonNumber})
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <Input
                                label="Watch Now Link (Optional)"
                                placeholder="লিংক না দিলে কার্ডে Upcoming দেখাবে"
                                value={watchUrl}
                                onValueChange={setWatchUrl}
                                variant="bordered"
                                startContent={<LinkIcon className="w-4 h-4 text-purple-300" />}
                                classNames={{
                                    inputWrapper:
                                        "border-white/15 bg-white/5 hover:border-purple-400/50",
                                }}
                            />
                        )}
                    </ModalBody>

                    <ModalFooter>
                        <Button
                            variant="flat"
                            className="bg-white/10 text-slate-200"
                            onPress={handleClose}
                            isDisabled={isSaving}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            isLoading={isSaving}
                            className="bg-purple-500/80 hover:bg-purple-500 text-white font-semibold shadow-lg shadow-purple-500/25"
                        >
                            {editingMovie ? "Save Changes" : "Submit Movie"}
                        </Button>
                    </ModalFooter>
                </form>
            </ModalContent>
        </Modal>
    );
}