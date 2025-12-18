export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <p className="text-base leading-relaxed text-gray-300 max-w-2xl mx-auto">
          Merupakan suatu kebahagiaan dan kehormatan bagi kami, apabila Bapak/Ibu/Saudara/i, berkenan hadir dan
          memberikan do'a restu kepada kedua mempelai.
        </p>

        <div className="pt-8 space-y-2">
          <p className="text-sm text-gray-400 uppercase tracking-widest">The Wedding of</p>
          <h3 className="text-4xl font-serif text-rose-300">Rizky & Dinda</h3>
        </div>

        <div className="pt-8 border-t border-gray-700">
          <div className="flex items-center justify-center gap-2 mb-4">
            <img
              src="/ringvitation-logo-placeholder.png"
              alt="Logo"
              className="h-8 w-8 opacity-80"
              onError={(e) => {
                e.currentTarget.style.display = "none"
              }}
            />
          </div>
          <p className="text-xs text-gray-400">© 2025 Made With Love by</p>
          <a
            href="https://ringvitation.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-rose-300 hover:text-rose-400 transition-colors"
          >
            Ringvitation.com
          </a>
        </div>
      </div>
    </footer>
  )
}
