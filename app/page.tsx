import Navbar from "./components/Navbar"
import { Upload, Search, Download, Scale } from "lucide-react"

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-[#F8F7F4]">
        <Navbar />

        {/* Hero Section */}
        <section className="flex flex-row items-center justify-between px-16 mt-24 max-w-6xl mx-auto gap-12">
          
          {/* Left side — text */}
          <div className="flex flex-col items-start text-start flex-1">
            <div className="bg-[#FDF3DC] text-[#C9A84C] text-sm font-medium px-4 py-1 rounded-full mb-6">
              Built for law students
            </div>
            <h1 className="text-5xl font-bold text-[#1B2A4A] max-w-lg leading-tight">
              Everything you need to study South African case law.
            </h1>
            <p className="text-gray-500 text-lg mt-6 max-w-md">
              Access, upload, and share case summaries with your peers. Built to make studying case law faster and smarter.
            </p>
            <div className="flex gap-4 mt-8">
              <button className="bg-[#1B2A4A] text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-[#243558]">
                Get started free
              </button>
              <button className="border border-[#1B2A4A] text-[#1B2A4A] px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-50">
                Browse cases
              </button>
            </div>

            <div className="flex mt-6 w-full max-w-md items-center bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm">
              <input 
                type="text" 
                placeholder="Search cases, topics or legislation..."
                className="flex-1 text-sm focus:outline-none placeholder:text-gray-400 bg-transparent text-[#1B2A4A]"
              />
              <button className="bg-[#1B2A4A] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#243558]">
                Search
              </button>
            </div>
          </div>

          {/* Right side — logo graphic */}
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <Scale size={200} className="text-[#C9A84C]" />
            <p className="text-[#C9A84C] text-4xl font-bold">BriefBase</p>
            <p className="text-gray-400 text-sm italic">Audi alteram partem</p>
          </div>
        </section>
        
        
        {/* Stats Section — full width navy band */}
        <section className="bg-[#1B2A4A] mt-24 py-12">
          <div className="flex flex-row items-center justify-center gap-24">
            <div className="text-center">
              <p className="text-4xl font-bold text-[#C9A84C]">1000+</p>
              <p className="text-gray-300 mt-1">Verified case Summaries</p>
            </div>
            <div className="w-px h-12 bg-[#243558]"></div>
            <div className="text-center">
              <p className="text-4xl font-bold text-[#C9A84C]">800</p>
              <p className="text-gray-300 mt-1">Students</p>
            </div>
            <div className="w-px h-12 bg-[#243558]"></div>
            <div className="text-center">
              <p className="text-4xl font-bold text-[#C9A84C]">12</p>
              <p className="text-gray-300 mt-1">Law Subjects</p>
            </div>
            <div className="w-px h-12 bg-[#243558]"></div>
            <div className="text-center">
              <p className="text-4xl font-bold text-[#C9A84C]">100%</p>
              <p className="text-gray-300 mt-1">Attorney reviewed</p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="flex flex-row justify-center text-start px-12 mt-24 gap-6 pb-24">
          <div className="bg-[#1B2A4A] p-5 rounded-3xl w-60">
            <Upload className="text-[#C9A84C] mb-3" size={24} />
            <p className="text-white font-bold">Upload summaries</p>
            <p className="text-gray-300 text-sm mt-2">Share your notes and case summaries with fellow students.</p>
          </div>
          <div className="bg-[#1B2A4A] p-5 rounded-3xl w-60">
            <Search className="text-[#C9A84C] mb-3" size={24} />
            <p className="text-white font-bold">Search case law</p>
            <p className="text-gray-300 text-sm mt-2">Find cases by name, subject, or keyword in seconds.</p>
          </div>
          <div className="bg-[#1B2A4A] p-5 rounded-3xl w-60">
            <Download className="text-[#C9A84C] mb-3" size={24} />
            <p className="text-white font-bold">Download & study</p>
            <p className="text-gray-300 text-sm mt-2">Save summaries and access them anytime, anywhere.</p>
          </div>
        </section>

        {/* Featured Cases Section */}
        <section className="flex flex-col items-center justify-center text-center px-6 mt-7">
          <div className="bg-[#FDF3DC] text-[#C9A84C] text-sm font-medium px-4 py-1 rounded-full mb-6">
            Popular cases
          </div>
          <h2 className="text-4xl font-bold text-[#1B2A4A] max-w-2xl leading-tight mb-12">
            Most accessed case summaries
          </h2>
          <div className="flex flex-row justify-center gap-6 max-w-5xl mx-auto">
            
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-start w-72 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-[#FDF3DC] text-[#C9A84C] text-xs font-medium px-3 py-1 rounded-full inline-block mb-4">
                Delict
              </div>
              <h3 className="text-[#1B2A4A] font-bold text-lg leading-tight">Donoghue v Stevenson</h3>
              <p className="text-gray-500 text-sm mt-2">[1932] AC 562 — Established the modern law of negligence and the neighbour principle.</p>
              <div className="flex items-center gap-1 mt-3">
                {[1,2,3,4,5].map((star) => (
                  <span key={star} className="text-[#C9A84C] text-sm">★</span>
                ))}
                <span className="text-gray-400 text-xs ml-1">(128)</span>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-400">Verified by attorney</span>
                <button className="flex items-center gap-1 text-xs text-[#1B2A4A] font-medium hover:text-[#C9A84C]">
                  <Download size={14} />
                  Download
                </button>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-start w-72 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-[#FDF3DC] text-[#C9A84C] text-xs font-medium px-3 py-1 rounded-full inline-block mb-4">
                Constitutional Law
              </div>
              <h3 className="text-[#1B2A4A] font-bold text-lg leading-tight">S v Makwanyane</h3>
              <p className="text-gray-500 text-sm mt-2">1995 (3) SA 391 — Landmark case abolishing the death penalty in South Africa.</p>
              <div className="flex items-center gap-1 mt-3">
                {[1,2,3,4,5].map((star) => (
                  <span key={star} className="text-[#C9A84C] text-sm">★</span>
                ))}
                <span className="text-gray-400 text-xs ml-1">(94)</span>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-400">Verified by attorney</span>
                <button className="flex items-center gap-1 text-xs text-[#1B2A4A] font-medium hover:text-[#C9A84C]">
                  <Download size={14} />
                  Download
                </button>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-start w-72 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-[#FDF3DC] text-[#C9A84C] text-xs font-medium px-3 py-1 rounded-full inline-block mb-4">
                Contract Law
              </div>
              <h3 className="text-[#1B2A4A] font-bold text-lg leading-tight">Carlill v Carbolic Smoke Ball Co</h3>
              <p className="text-gray-500 text-sm mt-2">[1893] 1 QB 256 — Defined the concept of offer and acceptance in contract law.</p>
              <div className="flex items-center gap-1 mt-3">
                {[1,2,3,4,5].map((star) => (
                  <span key={star} className="text-[#C9A84C] text-sm">★</span>
                ))}
                <span className="text-gray-400 text-xs ml-1">(76)</span>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-400">Verified by attorney</span>
                <button className="flex items-center gap-1 text-xs text-[#1B2A4A] font-medium hover:text-[#C9A84C]">
                  <Download size={14} />
                  Download
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* Testimonials Section */}
        <section className="flex flex-col items-center justify-center text-center px-6 mt-24">
          <div className="bg-[#FDF3DC] text-[#C9A84C] text-sm font-medium px-4 py-1 rounded-full mb-6">
            What students say
          </div>
          <h2 className="text-4xl font-bold text-[#1B2A4A] max-w-2xl leading-tight mb-12">
            Loved by law students
          </h2>
          <div className="flex flex-row justify-center gap-6 max-w-5xl mx-auto">

            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-start w-72 shadow-sm">
              <div className="flex items-center gap-1 mb-4">
                {[1,2,3,4,5].map((star) => (
                  <span key={star} className="text-[#C9A84C] text-sm">★</span>
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                "BriefBase saved me hours during exam prep. Having verified summaries in one place is a game changer."
              </p>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-[#1B2A4A] font-medium text-sm">Thabo M.</p>
                <p className="text-gray-400 text-xs">LLB Student — University of Pretoria</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-start w-72 shadow-sm">
              <div className="flex items-center gap-1 mb-4">
                {[1,2,3,4,5].map((star) => (
                  <span key={star} className="text-[#C9A84C] text-sm">★</span>
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                "Finally a platform built for South African law students. The case summaries are structured exactly how we need them."
              </p>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-[#1B2A4A] font-medium text-sm">Lerato K.</p>
                <p className="text-gray-400 text-xs">LLB Student — University of the Witwatersrand</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-start w-72 shadow-sm">
              <div className="flex items-center gap-1 mb-4">
                {[1,2,3,4,5].map((star) => (
                  <span key={star} className="text-[#C9A84C] text-sm">★</span>
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                "I uploaded my own summaries and got amazing feedback from other students. Love the community aspect."
              </p>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-[#1B2A4A] font-medium text-sm">Amara N.</p>
                <p className="text-gray-400 text-xs">LLB Student — University of Cape Town</p>
              </div>
            </div>

          </div>
        </section>

        {/* Why BriefBase Comparison Section */}
        <section className="flex flex-col items-center justify-center text-center px-6 mt-24">
          <div className="bg-[#FDF3DC] text-[#C9A84C] text-sm font-medium px-4 py-1 rounded-full mb-6">
            Why BriefBase?
          </div>
          <h2 className="text-4xl font-bold text-[#1B2A4A] max-w-2xl leading-tight mb-12">
            A smarter way to study
          </h2>
          <div className="flex flex-row justify-center gap-6 max-w-3xl mx-auto w-full">
            <div className="flex-1 bg-gray-100 rounded-2xl p-6 text-start">
              <p className="text-gray-500 font-bold text-sm mb-4 uppercase tracking-wide">Without BriefBase</p>
              <div className="flex flex-col gap-3">
                {["Searching through PDFs", "Disorganised notes", "Hours of reading", "No collaboration", "Unverified sources"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="text-red-400 text-lg">✕</span>
                    <span className="text-gray-500 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 bg-[#1B2A4A] rounded-2xl p-6 text-start">
              <p className="text-[#C9A84C] font-bold text-sm mb-4 uppercase tracking-wide">With BriefBase</p>
              <div className="flex flex-col gap-3">
                {["Instant search", "Structured summaries", "Key points first", "Community uploads", "Attorney verified"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="text-green-400 text-lg">✓</span>
                    <span className="text-white text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Trust Badges Section */}
        <section className="flex flex-col items-center justify-center text-center px-6 mt-24">
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {[
              { icon: "✓", text: "Attorney Reviewed" },
              { icon: "✓", text: "Student Verified" },
              { icon: "✓", text: "Free Forever" },
              { icon: "✓", text: "Secure Login" },
              { icon: "✓", text: "South African Law" },
            ].map((badge) => (
              <div key={badge.text} className="flex items-center gap-2 bg-white border border-gray-200 px-5 py-3 rounded-full shadow-sm">
                <span className="text-[#C9A84C] font-bold">{badge.icon}</span>
                <span className="text-[#1B2A4A] text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* University Logos Section */}
        <section className="flex flex-col items-center justify-center text-center px-6 mt-24">
          <p className="text-gray-400 text-sm mb-8">Trusted by students from</p>
          <div className="flex flex-wrap justify-center gap-8 max-w-3xl mx-auto">
            {["UP", "Wits", "UCT", "UJ", "UKZN", "NWU"].map((uni) => (
              <div key={uni} className="bg-white border border-gray-200 px-6 py-3 rounded-xl shadow-sm">
                <p className="text-[#1B2A4A] font-bold text-lg">{uni}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-400 text-xs mt-6 italic">Coming soon to universities across South Africa</p>
        </section>

        {/* FAQ Section */}
        <section className="flex flex-col items-center justify-center text-center px-6 mt-24 mb-16">
          <div className="bg-[#FDF3DC] text-[#C9A84C] text-sm font-medium px-4 py-1 rounded-full mb-6">
            FAQ
          </div>
          <h2 className="text-4xl font-bold text-[#1B2A4A] max-w-2xl leading-tight mb-12">
            Frequently asked questions
          </h2>
          <div className="flex flex-col gap-4 max-w-2xl w-full text-start">
            {[
              { q: "Is BriefBase free?", a: "Yes — BriefBase is completely free to join and use. No credit card required." },
              { q: "Are summaries attorney verified?", a: "Yes. Every summary on BriefBase is reviewed by a qualified attorney before receiving our verified badge." },
              { q: "Can I upload my own summaries?", a: "Absolutely. Any registered student can upload summaries. Uploaded summaries go through a review process before being verified." },
              { q: "Which universities are supported?", a: "BriefBase is built for South African law students across all universities — UP, Wits, UCT, UJ, UKZN, NWU and more." },
              { q: "Can I download summaries?", a: "Yes. All verified summaries are available to download as PDFs for offline study." },
            ].map((faq) => (
              <div key={faq.q} className="bg-white border border-gray-200 rounded-2xl p-6">
                <p className="text-[#1B2A4A] font-bold text-sm">{faq.q}</p>
                <p className="text-gray-500 text-sm mt-2">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* About Section — left/right layout */}
        <section className="bg-[#1B2A4A] py-24 px-12">
          <div className="max-w-5xl mx-auto flex flex-row items-center justify-between gap-12">
            <div className="flex-1">
              <div className="bg-[#243558] text-[#C9A84C] text-sm font-medium px-4 py-1 rounded-full mb-6 inline-block">
                Our story
              </div>
              <h2 className="text-4xl font-bold text-white leading-tight">
                Built by law students, for law students
              </h2>
              <p className="text-gray-300 text-lg mt-6">
                BriefBase was created by a law student who saw how difficult it was to find reliable, organised case summaries. Built alongside studies, verified by a practicing attorney, and contributed to by a growing community of students.
              </p>
            </div>
            <div className="flex-1 flex flex-col gap-4">
              <div className="bg-[#243558] p-6 rounded-2xl">
                <p className="text-[#C9A84C] text-3xl font-bold">1000+</p>
                <p className="text-white font-medium mt-1">Case summaries uploaded</p>
                <p className="text-gray-300 text-sm mt-1">And growing every week</p>
              </div>
              <div className="bg-[#243558] p-6 rounded-2xl">
                <p className="text-[#C9A84C] text-3xl font-bold">100%</p>
                <p className="text-white font-medium mt-1">Attorney verified content</p>
                <p className="text-gray-300 text-sm mt-1">Every summary reviewed by a qualified attorney</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works Section */}
        <section className="flex flex-col items-center justify-center text-center px-6 mt-24">
          <div className="bg-[#FDF3DC] text-[#C9A84C] text-sm font-medium px-4 py-1 rounded-full mb-6">
            Simple by design
          </div>
          <h2 className="text-4xl font-bold text-[#1B2A4A] max-w-2xl leading-tight">
            Up and running in minutes
          </h2>
          <div className="flex flex-row justify-center gap-6 mt-12">
            <div className="bg-[#1B2A4A] p-6 rounded-3xl w-60 text-start">
              <p className="text-[#C9A84C] text-2xl font-bold mb-3">1</p>
              <p className="text-white font-bold">Create an account</p>
              <p className="text-gray-300 text-sm mt-2">Sign up for free in under a minute.</p>
            </div>
            <div className="bg-[#1B2A4A] p-6 rounded-3xl w-60 text-start">
              <p className="text-[#C9A84C] text-2xl font-bold mb-3">2</p>
              <p className="text-white font-bold">Browse or upload</p>
              <p className="text-gray-300 text-sm mt-2">Access existing summaries or contribute your own.</p>
            </div>
            <div className="bg-[#1B2A4A] p-6 rounded-3xl w-60 text-start">
              <p className="text-[#C9A84C] text-2xl font-bold mb-3">3</p>
              <p className="text-white font-bold">Download and study</p>
              <p className="text-gray-300 text-sm mt-2">Save summaries and study smarter.</p>
            </div>
          </div>
        </section>

        {/* Subjects Section */}
        <section className="flex flex-col items-center justify-center text-center px-6 mt-24">
          <h2 className="text-4xl font-bold text-[#1B2A4A] max-w-2xl leading-tight mb-10">
            Subjects covered
          </h2>
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
            {["Contract Law", "Constitutional Law", "Criminal Law", "Delict", "Property Law", "Administrative Law", "Evidence", "Company Law"].map((subject, index) => (
              <div key={subject} className={`text-sm font-medium px-4 py-2 rounded-full ${index % 2 === 0 ? "bg-[#1B2A4A] text-white" : "bg-[#FDF3DC] text-[#C9A84C]"}`}>
                {subject}
              </div>
            ))}
          </div>
        </section>

        {/* Call to action Section */}
        <section className="flex flex-col items-center justify-center text-center px-6 mt-24 mb-24">
          <div className="bg-[#1B2A4A] px-16 py-16 rounded-3xl max-w-2xl w-full">
            <h2 className="text-4xl font-bold text-white leading-tight">
              Join 800+ law students already on BriefBase
            </h2>
            <p className="text-gray-300 text-lg mt-4">
              Free to join. No credit card required.
            </p>
            <button className="mt-8 bg-[#C9A84C] text-white px-8 py-3 rounded-lg text-sm font-medium hover:bg-[#b8943d]">
              Get started free
            </button>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#1B2A4A] px-8 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-row justify-between items-start mb-10">
            <div>
              <p className="text-[#C9A84C] text-xl font-bold">BriefBase</p>
              <p className="text-gray-300 text-sm mt-2 max-w-xs">
                The home for law students to access, share and study case summaries.
              </p>
            </div>
            <div className="flex gap-12">
              <div>
                <p className="text-white font-bold text-sm mb-3">Platform</p>
                <div className="flex flex-col gap-2">
                  <a href="#" className="text-gray-300 text-sm hover:text-[#C9A84C]">Browse</a>
                  <a href="#" className="text-gray-300 text-sm hover:text-[#C9A84C]">Case Law</a>
                  <a href="#" className="text-gray-300 text-sm hover:text-[#C9A84C]">Summaries</a>
                </div>
              </div>
              <div>
                <p className="text-white font-bold text-sm mb-3">Account</p>
                <div className="flex flex-col gap-2">
                  <a href="#" className="text-gray-300 text-sm hover:text-[#C9A84C]">Sign up</a>
                  <a href="#" className="text-gray-300 text-sm hover:text-[#C9A84C]">Log in</a>
                </div>
              </div>
              <div>
                <p className="text-white font-bold text-sm mb-3">Legal</p>
                <div className="flex flex-col gap-2">
                  <a href="#" className="text-gray-300 text-sm hover:text-[#C9A84C]">Terms</a>
                  <a href="#" className="text-gray-300 text-sm hover:text-[#C9A84C]">Privacy</a>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-[#243558] pt-6">
            <p className="text-gray-400 text-sm text-center">
              © 2025 BriefBase. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}