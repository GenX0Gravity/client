import { useState, useEffect, useCallback, useRef } from 'react';

function App() {
  const [progress, setProgress] = useState({ biology: 40 });
  const isMountedRef = useRef(true);

  // ✅ Perfect: Load once, no state calls in callbacks
  useEffect(() => {
    const saved = localStorage.getItem('vidyaProgress');
    if (saved && isMountedRef.current) {
      setProgress(JSON.parse(saved));
    }
    
    return () => { isMountedRef.current = false; };  // Cleanup
  }, []);

  // ✅ Memoized updater (stable function reference)
  const updateProgress = useCallback((key, value) => {
    setProgress(prev => {
      const newProg = { ...prev, [key]: value };
      // Async save - no React re-render dependency
      localStorage.setItem('vidyaProgress', JSON.stringify(newProg));
      return newProg;
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-6 md:p-12">
      {/* Header */}
      <header className="text-center mb-12 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-3 bg-emerald-100 px-6 py-3 rounded-full mb-6 shadow-lg">
          <span className="text-3xl">🏫</span>
          <h1 className="text-4xl md:text-5xl font-black text-emerald-900 tracking-tight">
            Vidya Rural Learning
          </h1>
        </div>
        <p className="text-xl text-gray-700 max-w-lg mx-auto leading-relaxed">
          Progressive Web App for offline education in villages
        </p>
      </header>
      
      <main className="max-w-5xl mx-auto space-y-10">
        {/* Progress Tracker */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-emerald-100/50">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-4xl">📈</span>
            <h2 className="text-3xl font-bold text-gray-900">
              Biology Course Progress: <span className="text-emerald-600">{progress.biology}%</span>
            </h2>
          </div>
          
          <div className="w-full bg-gray-200 rounded-2xl h-8 mb-8 overflow-hidden shadow-inner">
            <div 
              className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 h-8 rounded-2xl shadow-lg transition-all duration-1000 ease-out relative overflow-hidden"
              style={{ width: `${progress.biology}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button 
              className="group relative bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white py-5 px-8 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all active:scale-[0.97] border border-emerald-400/50"
              onClick={() => updateProgress('biology', 75)}
            >
              <span>⏳ Continue Lesson</span>
              <span className="absolute inset-0 bg-white/20 rounded-2xl scale-0 group-hover:scale-100 transition-transform origin-center" />
            </button>
            
            <button 
              className="group relative bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-5 px-8 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all active:scale-[0.97] border border-green-400/50"
              onClick={() => updateProgress('biology', 100)}
            >
              <span>✅ Mark Complete</span>
              <span className="absolute inset-0 bg-white/20 rounded-2xl scale-0 group-hover:scale-100 transition-transform origin-center" />
            </button>
          </div>
        </section>

        {/* Your Prototypes */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Your Learning Resources</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { href: '/biotab.html', emoji: '🔬', title: 'Biology Courses', desc: 'Interactive chapters' },
              { href: '/cell-theory.html', emoji: '🧬', title: 'Cell Theory', desc: 'Detailed lesson' },
              { href: '/home_page_1.html', emoji: '📊', title: 'Student Dashboard', desc: 'Progress overview' }
            ].map((item, i) => (
              <a 
                key={i}
                href={item.href} 
                className="group bg-gradient-to-br from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white p-10 rounded-3xl hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 shadow-xl hover:shadow-blue-500/30 text-center h-64 flex flex-col justify-center"
              >
                <div className="text-6xl mb-6 opacity-90 group-hover:opacity-100 group-hover:rotate-12 transition-all duration-500 mx-auto">
                  {item.emoji}
                </div>
                <h3 className="text-2xl font-bold mb-3 drop-shadow-lg">{item.title}</h3>
                <p className="opacity-90 text-lg drop-shadow-md">{item.desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* PWA Install Banner */}
        <section className="text-center p-12 bg-gradient-to-r from-yellow-50 via-orange-50 to-rose-50 border-4 border-dashed border-yellow-200/70 rounded-3xl backdrop-blur-xl shadow-2xl">
          <div className="text-6xl mb-6 animate-bounce">📱✨</div>
          <h3 className="text-3xl font-black mb-4 text-yellow-800 drop-shadow-lg">
            Install Vidya App!
          </h3>
          <p className="text-xl text-yellow-800 mb-8 max-w-lg mx-auto leading-relaxed">
            Add to home screen → Works 100% offline<br/>
            Progress auto-syncs when online
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
