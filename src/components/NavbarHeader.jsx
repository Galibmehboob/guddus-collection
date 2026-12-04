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
        <header className="sticky top-0 z-40 bg-slate-950/55 backdrop-blur-2xl border-b border-white/10 shadow-lg shadow-black/20">
            <Navbar maxWidth="xl" className="bg-transparent">
                {/* ওয়েবসাইটের নাম ও লোগো */}
                <NavbarBrand className="gap-2.5">
                    <div className="p-2 rounded-xl bg-purple-400/15 border border-purple-300/25 text-purple-300 backdrop-blur-md">
                        <Clapperboard className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-lg sm:text-xl tracking-tight text-white">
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
                <NavbarContent justify="end" className="gap-2">
                    {isAdmin ? (
                        <>
                            <NavbarItem>
                                <Button
                                    size="sm"
                                    radius="full"
                                    className="bg-purple-500/80 hover:bg-purple-500 text-white font-medium border border-purple-300/30 shadow-md shadow-purple-500/20"
                                    startContent={<PlusCircle className="w-4 h-4" />}
                                    onPress={onOpenAddModal}
                                >
                                    Add Movie
                                </Button>
                            </NavbarItem>
                            <NavbarItem>
                                <Button
                                    size="sm"
                                    radius="full"
                                    variant="flat"
                                    className="bg-white/10 hover:bg-rose-500/25 text-slate-200 hover:text-rose-200 border border-white/15"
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
                                className="bg-white/10 hover:bg-purple-400/25 text-purple-200 border border-white/15 backdrop-blur-md font-medium"
                                startContent={<ShieldCheck className="w-4 h-4" />}
                                onPress={onOpenLoginModal}
                            >
                                Admin
                            </Button>
                        </NavbarItem>
                    )}
                </NavbarContent>
            </Navbar>

            {/* মোবাইল ও ট্যাবলেটের জন্য ক্যাটাগরি বার */}
            <div className="flex lg:hidden gap-2 overflow-x-auto px-4 pb-3 pt-1">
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
                                    ? "bg-purple-400/25 border border-purple-300/40 text-purple-200 shrink-0 font-semibold"
                                    : "bg-white/5 border border-white/10 text-slate-300 shrink-0 font-medium"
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