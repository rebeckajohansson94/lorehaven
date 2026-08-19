export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/30">
      <div className="max-w-6xl mx-auto px-6 py-12 flex items-center justify-between text-sm text-gray-400">
        <span className="text-gold italic">Lorehaven</span>
        <span>&copy; {currentYear}</span>
      </div>
    </footer>
  );
}
