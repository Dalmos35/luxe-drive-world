import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Languages, Menu, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logo from "@/assets/logo.png";

interface NavigationProps {
  language: string;
  onLanguageChange: (lang: string) => void;
}

const Navigation = ({ language, onLanguageChange }: NavigationProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const translations = {
    hr: {
      home: "Početna",
      inventory: "Automobili",
      services: "Usluge",
      about: "O Nama",
      contact: "Kontakt",
    },
    en: {
      home: "Home",
      inventory: "Inventory",
      services: "Services",
      about: "About Us",
      contact: "Contact",
    },
    de: {
      home: "Startseite",
      inventory: "Inventar",
      services: "Dienstleistungen",
      about: "Über Uns",
      contact: "Kontakt",
    },
  };

  const t = translations[language as keyof typeof translations];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <img src={logo} alt="NaviMotion" className="h-10" />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-foreground hover:text-accent transition-colors">
              {t.home}
            </Link>
            <Link to="/automobili" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-accent transition-colors">
              {t.inventory}
            </Link>
            <Link to="/usluge" className="text-foreground hover:text-accent transition-colors">
              {t.services}
            </Link>
            <a href="#about" className="text-foreground hover:text-accent transition-colors">
              {t.about}
            </a>
            <a href="#contact" className="text-foreground hover:text-accent transition-colors">
              {t.contact}
            </a>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Languages className="h-4 w-4" />
                  {language.toUpperCase()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-popover z-50">
                <DropdownMenuItem onClick={() => onLanguageChange("hr")}>
                  Hrvatski
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onLanguageChange("en")}>
                  English
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Languages className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-popover z-50">
                <DropdownMenuItem onClick={() => onLanguageChange("hr")}>
                  Hrvatski
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onLanguageChange("en")}>
                  English
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4 animate-fade-in">
            <Link
              to="/"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.home}
            </Link>
            <Link
              to="/automobili"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.inventory}
            </Link>
            <Link
              to="/usluge"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.services}
            </Link>
            <a
              href="#about"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.about}
            </a>
            <a
              href="#contact"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.contact}
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
