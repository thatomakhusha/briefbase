import Container from "@/components/ui/Container";
import Link from "next/link";
import { Scale } from "lucide-react";

const navLinks = [
  { href: "/cases", label: "Browse Cases" },
  { href: "/subjects", label: "Subjects" },
  { href: "/about", label: "About" },
];

const Navbar = () => {
    return ( 
        <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-md">
            <Container className="flex items-center justify-between h-20">
                <Link href="/" aria-label="Verdict Home" className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                        <Scale className="h-8 w-6 text-white"/>
                    </div>
                    <span className="font-logo text-[2rem] leading-none font-bold">
                        Verdict
                    </span>
                </Link>
                <nav className="hidden items-center gap-14 md:flex text-lg font-medium text-text-secondary">
                    {navLinks.map((link) => (
                        <Link
                        key={link.href}
                        href={link.href}
                        className="transition-colors duration-200 hover:text-primary"
                        >
                        {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="flex items-center gap-6">
                    <Link
                        href="/login"
                        className="font-medium transition-colors hover:text-primary"
                    >
                        Sign In
                    </Link>

                    <Link
                        href="/register"
                        className="rounded-full bg-primary px-5 py-2.5 font-medium text-white transition-opacity hover:opacity-90"
                    >
                        Get Started Free
                    </Link>
                </div>
            </Container>
        </header>
     );
}
 
export default Navbar;