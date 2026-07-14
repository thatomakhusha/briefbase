import Container from "../ui/Container";
import { Zap, Search } from "lucide-react";
const Hero = () => {
    return ( 
        <section className="py-15">
            <Container className="grid grid-cols-2 items-center gap-16">
                <div className="flex flex-col gap-6">
                {/* Left content */}

                    {/* Heading */}
                    <h1>
                        <span>Every landmark case,</span><br/>
                        <span className="text-primary italic font-heading">
                            perfectly summarised.
                        </span>
                    </h1>

                    {/* Paragraph */}
                    <p className="text-body">
                        Attorney-verified case summaries for South African students. Discover, download, and contribute to the definitive legal research library.
                    </p>

                    {/* Search bar */}
                    <div className="flex items-center bg-white border border-border rounded-full px-4 py-3 gap-3 shadow-sm">
                        <Search size={18} className="text-text-secondary" />
                        <input type="text" placeholder="Search cases, subjects, courts, citations..." className="flex-1 text-sm bg-transparent"/>
                        <button className="bg-primary text-white px-6 py-2 rounded-full text-sm">Search</button>
                    </div>

                    {/* Quick search tags */}
                    <div className="flex flex-wrap gap-2">
                        {["Makate v Vodacom", "Barkhuizen v Napier", "Constitutional Law", "Contract Law"].map((tag) => (
                            <button key={tag} className="bg-gray-100 text-text-secondary px-3 py-1 rounded-lg text-sm hover:text-primary">
                                {tag}
                            </button>
                        ))}
                    </div>

                </div>

                {/* ── RIGHT COLUMN ── */}
                <div>
                    <img src="/gavel-Photoroom.PNG" alt="Gavel" className="w-full h-auto object-cover" />
                    <p className="text-gray-400 text-xs text-center italic tracking-wider">Audi Alteram Partem</p>
                </div>
                
            </Container>
            <div className="flex flex-row items-center justify-center gap-24 bg-primary-hover py-10 mt-14">
                    <div>
                        <p className="font-heading text-white text-center text-2xl">Launching Soon</p>
                        <p className="text-white text-center">Case Summaries</p>
                    </div>
                    <div className="w-px h-12 bg-white"></div>
                    <div>
                        <p className="font-heading text-white text-center text-2xl">Be the first</p>
                        <p className="text-white text-center">Students</p>
                    </div>
                    <div className="w-px h-12 bg-white"></div>
                    <div>
                        <p className="font-heading text-white text-center text-3xl">12+</p>
                        <p className="text-white text-center">Law Subjects</p>
                    </div>
                </div>
        </section>
     );
}
 
export default Hero;