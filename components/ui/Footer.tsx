export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/30 px-6 py-8 mt-24">
      <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-gray-400">
        <span>Lorehaven</span>
        <span>&copy; {currentYear}</span>
      </div>
    </footer>
  );
}
