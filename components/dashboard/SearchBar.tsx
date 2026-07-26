import { Search } from "lucide-react";

const SearchBar = () => {
    return ( 
        <section className="mt-5">
            <div className="bg-white rounded-2xl border border-border px-5 py-5">
                <div className="flex items-center px-4 py-2 gap-3 bg-[#F8F8F8] rounded-2xl border border-border">
                    <Search size={18} className="text-text-secondary" />
                    <input 
                        type="text" 
                        placeholder="Search cases, subjects, courts..."
                        className="flex-1 bg-transparent text-sm outline-none"
                    />
                    <button type="button" className="bg-primary text-white px-4 py-2 rounded-full text-sm">Search</button>
                </div>
            </div>
            
        </section>
     );
}
 
export default SearchBar;