import { heroData } from "@/data/portfolio";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center py-8 px-8 lg:px-20 text-cream mix-blend-difference">
            <a
                href="#"
                className="text-2xl font-serif font-bold tracking-tight hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-forest rounded-sm"
                aria-label="Back to top"
            >
                {heroData.name}
            </a>

            <div className="hidden md:flex items-center space-x-12 font-sans text-xs font-bold uppercase tracking-widest">
                <a href="#about" className="hover:opacity-60 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-4 focus-visible:ring-offset-forest rounded-sm">About me</a>
                <a href="#projects" className="hover:opacity-60 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-4 focus-visible:ring-offset-forest rounded-sm">Work</a>
                <a
                    href="#contact"
                    className="bg-mustard text-black px-8 py-3 rounded-badge hover:bg-orange-600 transition-all font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mustard focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
                >
                    Get in touch!
                </a>
            </div>
        </nav>
    );
}
