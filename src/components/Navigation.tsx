import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Facebook } from "lucide-react";
import logo from "@/assets/logo-new.png";
import njuskaloLogo from "@/assets/njuskalo-logo.png";

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logo} alt="NaviMotion" className="h-10" />
            <a
              href="https://www.facebook.com/profile.php?id=61581104423446"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition-all duration-300 hover:scale-110"
              aria-label="Facebook"
            >
              <Facebook className="h-8 w-8" />
            </a>
            <a
              href="https://www.njuskalo.hr/trgovina/st-karlo"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-all duration-300 hover:scale-110 hover:brightness-110"
              aria-label="Njuškalo"
            >
              <img src={njuskaloLogo} alt="Njuškalo" className="h-8" />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-foreground hover:text-accent transition-colors">
              Početna
            </Link>
            <Link to="/automobili" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-accent transition-colors">
              Automobili
            </Link>
            <Link to="/kalkulator" className="text-foreground hover:text-accent transition-colors">
              Kalkulator
            </Link>
            <Link to="/usluge" className="text-foreground hover:text-accent transition-colors">
              Usluge
            </Link>
            <Link to="/najam" className="text-foreground hover:text-accent transition-colors">
              Najam
            </Link>
            <Link to="/blog" className="text-foreground hover:text-accent transition-colors">
              Blog
            </Link>
            <a href="/#about" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-accent transition-colors">
              O Nama
            </a>
            <a href="#contact" className="text-foreground hover:text-accent transition-colors">
              Kontakt
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4 animate-fade-in">
            <Link
              to="/"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Početna
            </Link>
            <Link
              to="/automobili"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Automobili
            </Link>
            <Link
              to="/kalkulator"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Kalkulator
            </Link>
            <Link
              to="/usluge"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Usluge
            </Link>
            <Link
              to="/najam"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Najam
            </Link>
            <Link
              to="/blog"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <a
              href="/#about"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              O Nama
            </a>
            <a
              href="#contact"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Kontakt
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
