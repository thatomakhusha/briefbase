import Container from "../ui/Container";
import Link from "next/link";
import {
    Scale
} from "lucide-react";
import { FaGithub, FaInstagram } from "react-icons/fa";
const Footer = () => {
    const socials = [
        <FaGithub size={20} />,
        <FaInstagram size={20} />
    ];
    return ( 
        
        <footer
            className="bg-black text-center py-15 text-white"
            style={{
                backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.35) 0.7px, transparent 0.7px)",
                backgroundSize: "24px 24px",
            }}
        >
            <Container>
                <div className="grid lg:grid-cols-3 gap-20">
                    {/* Left */}
                    <div>
                        <Link href="/" aria-label="Verdict Home" className="flex items-center gap-3 mb-4">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary">
                                <Scale className="h-7 w-6 text-white"/>
                            </div>
                            <span className="font-logo text-[1.7rem] leading-none font-bold">
                                Verdict
                            </span>
                        </Link>
                        <p className="text-white/70 text-left  leading-7 max-w-sm">
                            South Africa's premier platform for attorney-verified legal
                            case summaries.
                        </p>
                        <div className="flex gap-8 mt-8">
                            {socials.map((icon, index) => (
                                <button
                                    key={index}
                                    className="w-5 h-5 rounded-full bg-white/10 hover:bg-primary transition flex items-center justify-center"
                                >
                                    {icon}
                                </button>
                            ))}
                        </div>
                    </div>
                    {/* Platform */}
                    <div className="text-left ml-47">
                        <p className="text-[0.9rem] font-semibold mb-5 text-white">Platform</p>

                        <ul className="space-y-4 text-white/40 text-[0.9rem] font-semibold mb-8s [&_a]:cursor-default [&_a]:transition-colors [&_a]:duration-200 [&_a:hover]:text-white">
                            <li>
                                <Link href="#">Browse Cases</Link>
                            </li>
                            <li>
                                <Link href="#">Verified Cases</Link>
                            </li>
                            <li>
                                <Link href="#">Upload Summary</Link>
                            </li>
                            <li>
                                <Link href="#">For Attorneys</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div className="text-left ml-15">
                        <p className="text-[0.9rem] font-semibold mb-5 text-white">Company</p>

                        <ul className="space-y-4 text-white/40 text-[0.9rem] font-semibold mb-8s [&_a]:cursor-default [&_a]:transition-colors [&_a]:duration-200 [&_a:hover]:text-white">
                            <li>
                                <Link href="#">About</Link>
                            </li>
                            <li>
                                <Link href="#">Careers</Link>
                            </li>
                            <li>
                                <Link href="#">Contact</Link>
                            </li>
                            <li>
                                <Link href="#">Privacy Policy</Link>
                            </li>
                            <li>
                                <Link href="#">Terms of Service</Link>
                            </li>
                        </ul>
                    </div>
                </div>
                {/* Divider */}
                <div className="border-t border-white/10 mt-15 mb-4"></div>

                {/* Bottom */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-[0.75rem]">
                    <div>
                        <p>© 2026 Makhusha Technologies. All rights reserved.</p>
                        <p>Verdict is a product of Makhusha Technologies.</p>
                    </div>
                    

                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-[#16A34A] rounded-full animate-pulse" />
                        <span>All systems operational</span>
                    </div>
                </div>
            </Container>
        </footer>
     );
}
 
export default Footer;