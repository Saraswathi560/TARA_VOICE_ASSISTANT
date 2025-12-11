import headerLogo from "@/assets/header-logo.png";

export function Header() {
  return (
    <header className="w-full px-6 py-4 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        <img src={headerLogo} alt="TalentSpotify Logo" className="w-10 h-10 object-contain" />
        <span className="text-xl font-semibold text-primary">TalentSpotify</span>
      </div>
    </header>
  );
}
