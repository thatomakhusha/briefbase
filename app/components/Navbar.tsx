import { Scale } from "lucide-react"

const Navbar = () => {
    return ( 
        <nav className="sticky top-0 z-50 w-full flex items-center justify-between px-8 py-4 bg-[#1B2A4A] border-b border-gray-200">
            <div className="flex items-center gap-2 text-xl font-bold text-[#C9A84C]">
                <Scale size={22} />
                BriefBase
            </div>
            <div className="flex gap-6">
                <a href="#" className="text-sm text-white hover:text-[#C9A84C]">Browse</a>
                <a href="#" className="text-sm text-white hover:text-[#C9A84C]">Case Law</a>
                <a href="#" className="text-sm text-white hover:text-[#C9A84C]">Summaries</a>
            </div>
            <div className="flex gap-4">
                <button className="text-sm text-white hover:text-[#C9A84C]">
                Log in
                </button>
                <button className="text-sm bg-[#C9A84C] text-white px-4 py-2 rounded-lg hover:bg-white hover:text-[#C9A84C]">
                Sign up
                </button>
            </div>
        </nav>
     );
}
 
export default Navbar;