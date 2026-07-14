import Container from "../ui/Container";
import { BookOpen } from "lucide-react";

const Subjects = () => {
    const subjects = [
        "Constitutional Law",
        "Contract Law",
        "Criminal Law",
        "Law of Delict",
        "Property Law",
        "Family Law",
        "Administrative Law",
        "Company Law",
        "Commercial Law",
        "Law of Evidence",
        "Civil Procedure",
        "Jurisprudence",
        "And More...",
    ];

    return (
        <section className="py-10 bg-[#F8F8F8] border-y border-border text-center mt-6 mb-23">
            <Container>
                <p className="text-text-secondary text-sm mb-1">
                Find landmark cases organised by legal discipline.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {subjects.map((subject) => (
                   <div
                        key={subject}
                        className={`rounded-full py-4 px-6 border flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
                            subject === "And More..."
                            ? "bg-primary text-white border-primary"
                            : "bg-white border-border hover:border-primary hover:text-primary"
                        }`}
                        >
                        <BookOpen size={18} />
                        <p className="font-medium">{subject}</p>
                </div>
                ))}
                </div>
            </Container>
        </section>
    );
};

export default Subjects;