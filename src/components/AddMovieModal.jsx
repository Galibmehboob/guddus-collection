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
import { Upload, Film, Star, Link as LinkIcon, Crop, Check, X } from "lucide-react";
import { CATEGORIES } from "../data/initialMovies";

const FORM_CATEGORIES = CATEGORIES.filter((cat) => cat !== "All Movies");

// ক্রপ করা অংশ কেটে ও কম্প্রেস করে Base64-এ রূপান্তর করার ফাংশন
const getCroppedImg = (imageSrc, pixelCrop) => {
    return new Promise((resolve) => {
        const image = new Image();
        image.src = imageSrc;
        image.onload = () => {
            const canvas = document.createElement("canvas");
            const MAX_WIDTH = 450;
            const scale = pixelCrop.width > MAX_WIDTH ? MAX_WIDTH / pixelCrop.width : 1;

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

    // ক্রপ করার স্টেটসমূহ
    const [rawImage, setRawImage] = useState(null);
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");

    const resetForm = () => {
        setTitle("");
        setDescription("");
        setRating("");
        setCategory("English Movie");
        setWatchUrl("");
        setPosterPreview("");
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

        const trimmedUrl = watchUrl.trim();
        const formattedUrl = trimmedUrl
            ? trimmedUrl.startsWith("http")
                ? trimmedUrl
                : `https://${trimmedUrl}`
            : "";

        setIsSaving(true);
        try {
            await onSaveMovie({
                id: editingMovie ? editingMovie.id : null,
                title: title.trim(),
                description: description.trim(),
                rating: rating.trim(),
                category,
                poster: posterPreview,
                watchUrl: formattedUrl,
            });
            resetForm();
            onClose();
        } catch {
            setError("সেভ করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            placement="center"
            size="md"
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

                        {/* যদি নতুন ছবি ক্রপ করা বাকি থাকে তবে ক্রপার দেখাবে */}
                        {rawImage ? (
                            <div className="flex flex-col gap-3 p-3 rounded-xl bg-white/5 border border-purple-400/30">
                                <div className="flex items-center justify-between text-xs text-purple-200 font-medium">
                                    <span className="flex items-center gap-1.5">
                                        <Crop className="w-4 h-4" /> ছবিটি নড়িয়ে ও জুম করে ঠিক করুন
                                    </span>
                                </div>

                                <div className="relative w-full h-60 rounded-xl overflow-hidden bg-slate-950">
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
                                    Movie Poster Image
                                </label>
                                <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-white/20 rounded-xl cursor-pointer bg-white/5 hover:bg-purple-500/10 hover:border-purple-400/50 transition-colors overflow-hidden">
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
                                {posterPreview && (
                                    <p className="text-[11px] text-slate-400 mt-1">
                                        ছবি পরিবর্তন করতে ওপরের ছবির ওপর আবার ক্লিক করুন।
                                    </p>
                                )}
                            </div>
                        )}

                        <Input
                            label="Movie / Series Name"
                            placeholder="যেমন: Spider-Man"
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
                            placeholder="মুভি বা সিরিজ সম্পর্কে ছোট একটি বিবরণ লিখুন (না দিলেও চলবে)"
                            value={description}
                            onValueChange={setDescription}
                            variant="bordered"
                            minRows={2}
                            maxRows={4}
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
                                placeholder="যেমন: 8.5"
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