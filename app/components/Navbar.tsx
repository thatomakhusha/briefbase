"use client"
import { Scale, Menu, X } from "lucide-react"
import { useState } from "react"

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    return ( 
        <nav className="sticky top-0 z-50 w-full bg-[#600018] border-b border-[#800020]">
            
            <div className="flex items-center justify-between px-8 py-4">
                <div className="flex items-center gap-2 text-xl font-bold text-white">
                    <Scale size={22} className="text-white" />
                    BriefBase
                </div>

                {/* Desktop links */}
                <div className="hidden lg:flex gap-6">
                    <a href="#" className="text-sm text-white hover:text-[#F0C0C8]">Browse</a>
                    <a href="#" className="text-sm text-white hover:text-[#F0C0C8]">Case Law</a>
                    <a href="#" className="text-sm text-white hover:text-[#F0C0C8]">Summaries</a>
                </div>

                {/* Desktop buttons */}
                <div className="hidden lg:flex gap-4">
                    <button className="text-sm text-white hover:text-[#F0C0C8]">
                        Log in
                    </button>
                    <button className="text-sm bg-white text-[#800020] px-4 py-2 rounded-lg hover:bg-[#F0C0C8]">
                        Sign up
                    </button>
                </div>

                {/* Hamburger icon — mobile only */}
                <button 
                    className="lg:hidden text-white"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile menu — only shows when menuOpen is true */}
            {menuOpen && (
                <div className="lg:hidden flex flex-col px-8 pb-6 gap-4 bg-[#600018]">
                    <a href="#" className="text-sm text-white hover:text-[#F0C0C8]">Browse</a>
                    <a href="#" className="text-sm text-white hover:text-[#F0C0C8]">Case Law</a>
                    <a href="#" className="text-sm text-white hover:text-[#F0C0C8]">Summaries</a>
                    <hr className="border-[#800020]" />
                    <button className="text-sm text-white hover:text-[#F0C0C8] text-start">
                        Log in
                    </button>
                    <button className="text-sm bg-white text-[#800020] px-4 py-2 rounded-lg hover:bg-[#F0C0C8] text-center">
                        Sign up
                    </button>
                </div>
            )}

        </nav>
     );
}
 
export default Navbar;