import { Scale, ArrowRight } from "lucide-react"; 

const CTA = () => {
    return ( 
        <section
            className="bg-primary-hover text-center py-24 text-white"
            style={{
                backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.35) 0.7px, transparent 0.7px)",
                backgroundSize: "24px 24px",
            }}
        >
            <div className="max-w-3xl mx-auto text-center">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
                    <Scale size={28} className="text-white"/>
                </div>
                <h2 className="text-white mb-5 leading-tight">Start researching smarter today</h2>
                <p className="text-white/70 mb-10 max-w-xl mx-auto">
                    Join over 94,000 South African law students already using CaseConnect to study more effectively.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                    <button className="bg-white text-primary hover:opacity-90 px-8 py-3 rounded-full">
                        Create free account
                    </button>
                    <button className="inline-flex items-center gap-2 text-white hover:bg-white/10 px-8 py-3 rounded-full">
                        Browse cases 
                        <ArrowRight size={16} />
                    </button>
                </div>
                <p className="text-white/70 text-[0.9rem]">No credit card required · Free for all students</p>
            </div>
        </section>
     );
}
 
export default CTA;