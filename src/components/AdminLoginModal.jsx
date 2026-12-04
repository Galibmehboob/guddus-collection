import { useState } from "react";
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    Input,
} from "@heroui/react";
import { ShieldCheck, Lock, User } from "lucide-react";

// এখান থেকে আপনার নিজের ইউজারনেম ও পাসওয়ার্ড সেট করুন
const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "guddu123",
};

export default function AdminLoginModal({ isOpen, onClose, onLoginSuccess }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        if (
            username.trim() === ADMIN_CREDENTIALS.username &&
            password === ADMIN_CREDENTIALS.password
        ) {
            setError("");
            setUsername("");
            setPassword("");
            onLoginSuccess();
            onClose();
        } else {
            setError("ইউজারনেম বা পাসওয়ার্ড সঠিক নয়!");
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            placement="center"
            size="sm"
            backdrop="blur"
            classNames={{
                base: "bg-slate-900/75 backdrop-blur-2xl border border-white/15 text-slate-100 shadow-2xl",
                header: "border-b border-white/10",
                footer: "border-t border-white/10",
            }}
        >
            <ModalContent>
                <form onSubmit={handleLogin}>
                    <ModalHeader className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-purple-500/20 text-purple-300">
                            <ShieldCheck className="w-5 h-5" />
                        </div>
                        <span>Admin Login</span>
                    </ModalHeader>

                    <ModalBody className="py-5 gap-4">
                        {error && (
                            <p className="text-xs text-rose-300 bg-rose-500/15 border border-rose-400/25 px-3 py-2 rounded-xl">
                                {error}
                            </p>
                        )}

                        <Input
                            label="Username"
                            placeholder="ইউজারনেম লিখুন"
                            value={username}
                            onValueChange={setUsername}
                            variant="bordered"
                            startContent={<User className="w-4 h-4 text-purple-300" />}
                            classNames={{
                                inputWrapper: "border-white/15 bg-white/5 hover:border-purple-400/50",
                            }}
                            isRequired
                        />

                        <Input
                            label="Password"
                            type="password"
                            placeholder="পাসওয়ার্ড লিখুন"
                            value={password}
                            onValueChange={setPassword}
                            variant="bordered"
                            startContent={<Lock className="w-4 h-4 text-purple-300" />}
                            classNames={{
                                inputWrapper: "border-white/15 bg-white/5 hover:border-purple-400/50",
                            }}
                            isRequired
                        />
                    </ModalBody>

                    <ModalFooter>
                        <Button variant="flat" className="bg-white/10 text-slate-200" onPress={onClose}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="bg-purple-500/80 hover:bg-purple-500 text-white font-semibold shadow-lg shadow-purple-500/25"
                        >
                            Login
                        </Button>
                    </ModalFooter>
                </form>
            </ModalContent>
        </Modal>
    );
}