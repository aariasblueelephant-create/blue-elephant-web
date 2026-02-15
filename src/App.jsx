import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-blue-elephant-50 flex flex-col items-center justify-center p-4">
      <header className="mb-8 text-center">
        <h1 className="text-6xl font-black text-blue-elephant-900 mb-2 drop-shadow-sm">
          Blue Elephant No
        </h1>
        <p className="text-xl text-blue-elephant-600 font-medium">
          Powerful. Gentle. Web.
        </p>
      </header>

      <main className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-blue-elephant-100 p-10">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">
              Welcome to the Herd
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We build robust, scalable, and beautiful web experiences.
              Like an elephant, we are strong and memorable.
              Like the color blue, we are calm and trustworthy.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="px-6 py-3 bg-blue-elephant-600 hover:bg-blue-elephant-700 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-blue-elephant-200 cursor-pointer active:scale-95">
                Get Started
              </button>
              <button className="px-6 py-3 bg-white text-blue-elephant-700 border-2 border-blue-elephant-100 hover:border-blue-elephant-300 rounded-xl font-semibold transition-all cursor-pointer hover:bg-blue-elephant-50">
                Learn More
              </button>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="w-64 h-64 bg-blue-elephant-100 rounded-full flex items-center justify-center relative overflow-hidden ring-8 ring-blue-elephant-50">
              <div className="text-9xl animate-bounce">
                🐘
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-12 text-blue-elephant-400 text-sm font-medium">
        © 2026 Blue Elephant Web. All rights reserved.
      </footer>
    </div>
  )
}

export default App
