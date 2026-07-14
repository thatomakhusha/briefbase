"use client"
import { useState } from "react"
import Container from "../ui/Container"
import { ChevronDown } from "lucide-react"

const faqs = [
    { q: "How are case summaries verified?", a: "Every summary undergoes a rigorous review by a practising South African attorney. Reviewers check legal accuracy, correct citation, comprehensive principle coverage, and appropriate summarisation before awarding the verified badge." },
    { q: "Can I upload my own case summaries?", a: "Yes. Registered students can submit case summaries through the Upload page. Once submitted, an attorney from our verification panel reviews the submission within 3–5 business days. Approved summaries earn you contribution points and are attributed to you." },
    { q: "Is Verdict free to use?", a: "Yes — Verdict is completely free to join and use. No credit card required. Browse, download and upload case summaries at no cost." },
    { q: "Are the summaries free to download?", a: "Yes. All verified summaries on Verdict are available to download as PDFs for offline study, completely free of charge." },
    { q: "How do I become a verification attorney?", a: "Practising attorneys with at least three years of post-admission experience can apply through the Attorney Portal. Applications are reviewed by our editorial board monthly." },
]

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    return ( 
        <section className="py-15 text-center">
            <Container>
                <p className="section-heading">FAQ</p>
                <p className="section-text">Frequently asked questions</p>

                <div className="mt-12 flex flex-col gap-4 text-left max-w-3xl mx-auto">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border border-border rounded-2xl overflow-hidden cursor-pointer">
                            
                            {/* Question row — full width hover */}
                            <div 
                                className="flex items-center justify-between px-6 py-3 hover:bg-surface transition-colors"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <p className="text-text text-[0.95rem] font-medium">{faq.q}</p>
                                <ChevronDown size={18} className={`text-text-secondary transition-transform shrink-0 ml-4 ${openIndex === index ? "rotate-180" : ""}`} />
                            </div>

                            {/* Answer */}
                            {openIndex === index && (
                                <div className="px-6 pb-5">
                                    <p className="text-text-secondary text-sm leading-relaxed">{faq.a}</p>
                                </div>
                            )}

                        </div>
                    ))}
                </div>

            </Container>
        </section>
     );
}
 
export default FAQ;