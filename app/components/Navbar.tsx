import { Scale } from "lucide-react"

const Navbar = () => {
    return ( 
        <nav className="sticky top-0 z-50 w-full flex items-center justify-between px-8 py-4 bg-[#600018] border-b border-[#800020]">
            <div className="flex items-center gap-2 text-xl font-bold text-white">
                <Scale size={22} className="text-white" />
                CaseConnect
            </div>
            <div className="flex gap-6">
                <a href="#" className="text-sm text-white hover:text-[#F0C0C8]">Browse</a>
                <a href="#" className="text-sm text-white hover:text-[#F0C0C8]">Case Law</a>
                <a href="#" className="text-sm text-white hover:text-[#F0C0C8]">Summaries</a>
            </div>
            <div className="flex gap-4">
                <button className="text-sm text-white hover:text-[#F0C0C8]">
                    Log in
                </button>
                <button className="text-sm bg-white text-[#800020] px-4 py-2 rounded-lg hover:bg-[#F0C0C8]">
                    Sign up
                </button>
            </div>
        </nav>
     );
}
 
export default Navbar;