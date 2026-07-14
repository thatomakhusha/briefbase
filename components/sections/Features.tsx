import Container from "../ui/Container";
import {
  Shield,
  Search,
  Download,
  Upload,
  BookOpen,
  Bookmark,
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Shield size={22} strokeWidth={2} />,
      title: "Attorney Verified",
      desc: "Every summary reviewed by South African practising attorneys for legal accuracy and completeness.",
      badge: "Quality assurance",
    },
    {
      icon: <Search size={22} strokeWidth={2} />,
      title: "Intelligent Search",
      desc: "Find cases by citation, subject, court, year, legal principle, or natural language query.",
      badge: "Instant results",
    },
    {
      icon: <Download size={22} strokeWidth={2} />,
      title: "PDF Downloads",
      desc: "Download beautifully formatted PDF summaries for offline study and exam revision.",
      badge: "Always available",
    },
    {
      icon: <Upload size={22} strokeWidth={2} />,
      title: "Contribute Summaries",
      desc: "Upload your own case summaries and earn recognition when they pass attorney review.",
      badge: "Earn credits",
    },
    {
      icon: <BookOpen size={22} strokeWidth={2} />,
      title: "Curriculum Aligned",
      desc: "Cases organised by subject — mapped to your LLB curriculum.",
      badge: "University aligned",
    },
    {
      icon: <Bookmark size={22} strokeWidth={2} />,
      title: "Save & Organise",
      desc: "Build personal collections, create study sets, and track your reading progress.",
      badge: "Study smarter",
    },
  ];

  return (
    <section className="py-13 bg-white">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="section-heading">Platform Features</p>

          <p className="section-text mt-2">
            Built for serious students
          </p>

          <p className="text-body mt-4">
            Everything you need to research cases faster and study more
            effectively.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-[28px] border border-[#E7E7E7] bg-white px-9 py-7 hover:shadow-lg hover:border-[#D1D5DB] transition-all duration-200 group"
            >
              {/* Icon */}
              <div className="w-11 h-10 rounded-full bg-[#FFF1F4] text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-200 ">
                {feature.icon}
              </div>

              {/* Heading + Badge */}
              <div className="flex items-start justify-between gap-6 mb-4">
                <p className="font-heading text-(--text-sm) leading-tight max-w-52.5 font-bold">
                  {feature.title}
                </p>

                <span className="mt-1 whitespace-nowrap rounded-full border border-[#E5E7EB] px-2 py-1 text-[0.8rem] text-[#6B7280]">
                  {feature.badge}
                </span>
              </div>

              {/* Description */}
              <p className="text-[0.9rem] text-[#6B7280]">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Features;