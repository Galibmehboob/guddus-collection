import { useState, useEffect } from "react";

const WALLPAPERS = [
    "https://i.ibb.co.com/nMq74PSx/demon-slayer-group-1rrm4n3p5vzr58oy.jpg",
    "https://i.ibb.co.com/5WbSz3sH/f016a894e39c71ebf3fb1b1fb44ed9e1.jpg",
    "https://i.ibb.co.com/yFRfX4Pj/manga-anime-one-piece-naruto-shippuuden-wallpaper-preview.jpg",
    "https://i.ibb.co.com/SXCZvHBW/Studio-Ghibli-Desktop-Backgrounds.jpg",
];

export default function BackgroundSlideshow() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % WALLPAPERS.length);
        }, 7000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 z-0 overflow-hidden bg-[#090714] pointer-events-none">
            {WALLPAPERS.map((imgUrl, index) => (
                <img
                    key={imgUrl}
                    src={imgUrl}
                    alt=""
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-10000 ease-in-out blur-[1px] scale-105 ${index === currentIndex ? "opacity-60" : "opacity-0"
                        }`}
                />
            ))}

            {/* হালকা ডার্ক ও বেগুনি গ্লো ওভারলে */}
            <div className="absolute inset-0 bg-linear-to-br from-[#090714]/65 via-[#130d26]/55 to-[#090714]/75" />
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-violet-400/15 rounded-full blur-3xl" />
        </div>
    );
}