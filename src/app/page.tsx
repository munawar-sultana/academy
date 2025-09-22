export default function Page() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl font-bold text-sky-700 mb-4">Bright Academy</h1>
      <p className="text-gray-600 mb-6">تعلیم میں نکھار — روشن مستقبل کے لیے</p>
      <div className="rounded-xl overflow-hidden shadow-md max-w-md w-full">
        {/* Hero image in /public/academy.jpg */}
        <img src="/academy.jpg" alt="Bright Academy" className="w-full h-72 object-cover" />
      </div>
    </main>
  )
}
