"use client";

interface NavbarProps {
  onNavClick: (id: string) => void;
}

const navItems = [
  { id: "gift", emoji: "🎁", label: "Our Gift" },
  { id: "howItWorks", emoji: "✨", label: "How It Works" },
  { id: "contact", emoji: "💌", label: "Contact" },
];

export default function Navbar({ onNavClick }: NavbarProps) {
  return (
    <>
      {/* Mobile: horizontal top bar */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-around bg-white/80 backdrop-blur-md border-b border-wedding-gold/20 px-4 py-3 md:hidden">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavClick(item.id)}
            className="flex flex-col items-center gap-1 text-wedding-warm hover:text-wedding-charcoal transition-colors cursor-pointer"
          >
            <span className="text-lg">{item.emoji}</span>
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Desktop: vertical left sidebar */}
      <nav className="hidden md:flex fixed top-0 left-0 bottom-0 z-40 w-64 flex-col items-center justify-center gap-4 bg-white/80 backdrop-blur-md border-r border-wedding-gold/20 px-6">
        <h1 className="font-serif text-2xl text-wedding-charcoal mb-2">
          Thijs & Sieta
        </h1>
        <p className="text-sm text-wedding-warm mb-6">Our Honeymoon Fund</p>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavClick(item.id)}
            className="w-full flex items-center gap-3 rounded-xl px-4 py-3 text-wedding-warm hover:bg-wedding-gold/10 hover:text-wedding-charcoal transition-colors cursor-pointer"
          >
            <span className="text-xl">{item.emoji}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
