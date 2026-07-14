import Container from "../ui/Container";
import { Check } from "lucide-react";

const Verification = () => {
    return ( 
        <section>
            <Container className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <p className="section-heading mb-3">Attorney Verification</p>
                        <p className="section-text mb-3">Reviewed by South Africa's finest legal minds</p>
                        <p className="text-body mb-8">
                            Every case summary on CaseConnect is reviewed by a practising South African attorney before publication. 
                            Our verification panel includes advocates, attorneys, and academic practitioners from across the country.
                        </p>
                        <div className="space-y-4">
                            {[
                                ["Legal accuracy check", "Verified against primary sources and authoritative legal databases"],
                                ["Key principles review", "Core legal principles and ratio decidendi identified and confirmed"],
                                ["Citation verification", "All citations, paragraph references, and case details independently checked"],
                            ].map(([title, desc]) => (
                                <div key={title} className="flex gap-4 items-start">
                                <div className="w-6 h-6 bg-[#D1FAE5] rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                    <Check size={12} className="text-[#065F46]" strokeWidth={3} />
                                </div>
                                <div>
                                    <div className="font-semibold text-sm text-text mb-0.5">{title}</div>
                                    <div className="text-sm text-muted-foreground">{desc}</div>
                                </div>
                                </div>
                            ))}
                        </div>
                    </div>
                        <div>
                            <img src="/scales-justice.png" alt="Gavel" className="w-full h-auto object-cover" />
                        </div>
                </div>
            </Container>
        </section>
     );
}
 
export default Verification;