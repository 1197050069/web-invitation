export default function URLGuide() {
  const examples = [
    {
      title: "Nama Tunggal",
      url: "?untuk=Budi",
      display: "Budi",
    },
    {
      title: "Nama dengan Spasi",
      url: "?untuk=Budi%20Santoso",
      display: "Budi Santoso",
    },
    {
      title: "Nama dengan &",
      url: "?untuk=Budi%20%26%20Ani",
      display: "Budi & Ani",
    },
    {
      title: "Nama dengan Pasangan",
      url: "?untuk=Keluarga%20Bapak%20Budi",
      display: "Keluarga Bapak Budi",
    },
    {
      title: "Nama Lengkap",
      url: "?untuk=Bapak%20Budi%20Santoso%20%26%20Keluarga",
      display: "Bapak Budi Santoso & Keluarga",
    },
  ]

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Panduan Membuat Link Undangan Custom</h2>
        <p className="text-muted-foreground">
          Tambahkan parameter <code className="bg-muted px-2 py-1 rounded">?untuk=</code> di akhir URL untuk
          personalisasi nama tamu
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Contoh Penggunaan:</h3>
        <div className="space-y-4">
          {examples.map((example, index) => (
            <div key={index} className="border rounded-lg p-4 space-y-2">
              <h4 className="font-medium text-sm text-muted-foreground">{example.title}</h4>
              <div className="font-mono text-sm bg-muted p-2 rounded break-all">
                https://your-wedding-site.vercel.app/{example.url}
              </div>
              <div className="text-sm">
                Akan tampil sebagai: <span className="font-semibold">{example.display}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-l-4 border-rose-500 bg-rose-50 p-4 space-y-2">
        <h3 className="font-semibold">Tips Penting:</h3>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>
            Gunakan <code className="bg-white px-1 rounded">%20</code> untuk spasi
          </li>
          <li>
            Gunakan <code className="bg-white px-1 rounded">%26</code> untuk karakter &
          </li>
          <li>Nama akan otomatis ditampilkan dengan format yang rapi</li>
          <li>Jika tidak ada parameter untuk, akan menampilkan "Tamu Undangan"</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Cara Mudah Membuat Link:</h3>
        <ol className="list-decimal list-inside space-y-2 text-sm">
          <li>Copy URL dasar website undangan Anda</li>
          <li>Tambahkan ?untuk= di akhir URL</li>
          <li>Ketik nama tamu (spasi akan otomatis dikonversi)</li>
          <li>Untuk karakter khusus seperti &, ganti dengan %26</li>
        </ol>
      </div>
    </div>
  )
}
