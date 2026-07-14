import LegalIllustration from "./LegalIllustration";

export default function LoginRight() {
    return (
            <section className="hidden lg:flex flex-col items-center justify-center bg-primary-hover text-white relative overflow-hidden">
                        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.08) 0%, transparent 50%)" }} />
        
                        <div className="relative z-10 flex flex-col items-center text-center w-full max-w-xl px-10">
                            <div className="mb-12">
                                <LegalIllustration />
                            </div>
        
                            <p className="text-2xl section-text leading-tight font-bold text-white! mb-3 max-w-md">
                                South Africa's legal research companion
                            </p>
        
                            <p className="text-white/80 leading-8 text-sm max-w-xs">
                                Access attorney-reviewed case summaries organised by
                                subject and legal discipline.
                            </p>
        
                            <div className="flex justify-center gap-12 mt-16 mb-10">
                                <div>
                                    <p className="font-heading text-[1rem]">12+</p>
                                    <p className="text-white/70 text-[0.8rem]">Subjects</p>
                                </div>
        
                                <div>
                                    <p className="font-heading text-[1rem]">100+</p>
                                    <p className="text-white/70 text-[0.8rem]">Case Summaries</p>
                                </div>
                            {/*         
                                <div>
                                    <p className="font-heading text-[1rem]">94K+</p>
                                    <p className="text-white/70 text-[0.8rem]">Students</p>
                                </div> 
                            */}
                            </div>
                        </div>
                    </section>
     );
}