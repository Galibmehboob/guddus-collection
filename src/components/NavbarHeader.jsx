import {
    Navbar,
    NavbarBrand,
    NavbarContent,
    NavbarItem,
    Button,
} from "@heroui/react";
import { Clapperboard, PlusCircle, ShieldCheck, LogOut } from "lucide-react";
import { CATEGORIES } from "../data/initialMovies";

export default function NavbarHeader({
    selectedCategory,
    onSelectCategory,
    onOpenAddModal,
    isAdmin,
    onOpenLoginModal,
    onLogout,
}) {
    return (
        <header className="sticky top-0 z-40 bg-slate-950/60 backdrop-blur-2xl border-b border-white/10 shadow-lg shadow-black/20">
            <Navbar
                maxWidth="xl"
                className="bg-transparent"
                classNames={{
                    wrapper: "px-3 sm:px-6 h-14 sm:h-16 gap-2",
                }}
            >
                {/* ওয়েবসাইটের নাম ও লোগো */}
                <NavbarBrand className="gap-2 shrink-0">
                    <div className="p-1.5 sm:p-2 rounded-xl bg-purple-400/15 border border-purple-300/25 text-purple-300 backdrop-blur-md">
                        <Clapperboard className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span className="font-bold text-base sm:text-xl tracking-tight text-white whitespace-nowrap">
                        Guddu&apos;s <span className="text-purple-300">Collections</span>
                    </span>
                </NavbarBrand>

                {/* ডেস্কটপ ক্যাটাগরি মেনু */}
                <NavbarContent className="hidden lg:flex gap-2" justify="center">
                    {CATEGORIES.map((category) => {
                        const isActive = selectedCategory === category;
                        return (
                            <NavbarItem key={category}>
                                <Button
                                    size="sm"
                                    radius="full"
                                    variant={isActive ? "flat" : "light"}
                                    className={
                                        isActive
                                            ? "bg-purple-400/25 border border-purple-300/40 text-purple-200 font-semibold backdrop-blur-md shadow-sm"
                                            : "text-slate-300 hover:text-purple-200 hover:bg-white/5 font-medium"
                                    }
                                    onPress={() => onSelectCategory(category)}
                                >
                                    {category}
                                </Button>
                            </NavbarItem>
                        );
                    })}
                </NavbarContent>

                {/* ডান পাশের বাটন (Admin / Add Movie / Logout) */}
                <NavbarContent justify="end" className="gap-1.5 sm:gap-2 shrink-0">
                    {isAdmin ? (
                        <>
                            <NavbarItem>
                                <Button
                                    size="sm"
                                    radius="full"
                                    className="h-8 px-2.5 sm:px-3.5 text-xs sm:text-sm bg-purple-500/80 hover:bg-purple-500 text-white font-medium border border-purple-300/30 shadow-md shadow-purple-500/20"
                                    startContent={<PlusCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                                    onPress={onOpenAddModal}
                                >
                                    <span className="sm:hidden">Add</span>
                                    <span className="hidden sm:inline">Add Movie</span>
                                </Button>
                            </NavbarItem>
                            <NavbarItem>
                                <Button
                                    size="sm"
                                    radius="full"
                                    variant="flat"
                                    isIconOnly
                                    aria-label="Logout"
                                    className="sm:hidden w-8 h-8 min-w-8 bg-white/10 hover:bg-rose-500/25 text-slate-200 hover:text-rose-200 border border-white/15"
                                    onPress={onLogout}
                                >
                                    <LogOut className="w-3.5 h-3.5" />
                                </Button>
                                <Button
                                    size="sm"
                                    radius="full"
                                    variant="flat"
                                    className="hidden sm:inline-flex h-8 px-3.5 text-sm bg-white/10 hover:bg-rose-500/25 text-slate-200 hover:text-rose-200 border border-white/15"
                                    startContent={<LogOut className="w-4 h-4" />}
                                    onPress={onLogout}
                                >
                                    Logout
                                </Button>
                            </NavbarItem>
                        </>
                    ) : (
                        <NavbarItem>
                            <Button
                                size="sm"
                                radius="full"
                                variant="flat"
                                className="h-8 px-3 text-xs sm:text-sm bg-white/10 hover:bg-purple-400/25 text-purple-200 border border-white/15 backdrop-blur-md font-medium"
                                startContent={<ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                                onPress={onOpenLoginModal}
                            >
                                Admin
                            </Button>
                        </NavbarItem>
                    )}
                </NavbarContent>
            </Navbar>

            {/* মোবাইল ও ট্যাবলেটের জন্য ক্যাটাগরি বার (হাইড করা স্ক্রলবারসহ) */}
            <div className="flex lg:hidden gap-2 overflow-x-auto px-3 sm:px-6 pb-2.5 pt-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                        <Button
                            key={category}
                            size="sm"
                            radius="full"
                            variant="flat"
                            className={
                                isActive
                                    ? "h-7 px-3 text-xs bg-purple-400/25 border border-purple-300/40 text-purple-200 shrink-0 font-semibold"
                                    : "h-7 px-3 text-xs bg-white/5 border border-white/10 text-slate-300 shrink-0 font-medium"
                            }
                            onPress={() => onSelectCategory(category)}
                        >
                            {category}
                        </Button>
                    );
                })}
            </div>
        </header>
    );
}