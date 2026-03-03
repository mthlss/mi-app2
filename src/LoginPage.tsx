import React, { useState } from "react";
import { motion } from "framer-motion"
import { Eye, EyeOff, Loader2 } from "lucide-react"

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSummit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 1500));

        setLoading(false);
        alert('Loogged in as ${email}');
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8"
            >
                <div className="mb-5 text-center flex flex-col items-center gap-4">
                    <img src="./jesucristo.gif"
                        className="w-40 h-40" />
                    <h1 className="text-black text-3xl font-bold">Welcome Perro</h1>
                    <p className="text-gray-500 mt-1">sing in yur acoun</p>
                </div>

                <form onSubmit={handleSummit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email
                        </label>
                        <input type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl text-black border border-gray-300 focus:ring-2 focus:ring-black focus:outline-none transition"
                            placeholder="you@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>
                        <div className="relative">
                            <input className="w-full px-4 py-3 rounded-xl border text-black border-gray-300 focus:ring-2 focus:ring-black focus:outline-none transition"
                                type={showPassword ? "text" : "password"}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="********"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-500 hover:text-gray-700"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center justify-center text-sm">
                        <label className="flex items-center gap-2 text-gray-600">
                            <input type = "checkbox" className="rounded border-gray-300 "></input>
                            remember me</label>
                            <a href="#" className="text-black font-medium hover:underline">se te olvido lonche?</a>

                    </div>
                    <button 
                        type="submit" 
                        className="w-full flex items-center justify-center gap-2 bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition disabled:opacity-70"
                        disabled = {loading}
                        >{loading && <Loader2 className="animate-spin" size={18} />}
                        {loading ? "singing in..." : "sing in"}
                        
                    </button>
                    <p className="mt-8 text-center text-sm text-gray-500"> <a href="#" className="font-medium text-black hover:underline">sign up</a> </p>
                </form>
            </motion.div>
        </div>
    )
}