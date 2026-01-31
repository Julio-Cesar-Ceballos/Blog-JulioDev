import Link from 'next/link';
import { ArrowRight, Code2, Database } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center px-6">
      <h1 className="text-7xl font-black mb-4">JULIO <span className="text-blue-500">.</span></h1>
      <p className="text-gray-400 text-xl max-w-2xl text-center mb-12">
        Construyendo experiencias Frontend de alto rendimiento y extrayendo valor mediante Data Science.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        <div className="p-8 rounded-3xl border border-white/10 bg-white/5">
          <Code2 className="text-blue-400 mb-4" />
          <h3 className="text-xl font-bold mb-2">Desarrollo Moderno</h3>
          <p className="text-sm text-gray-400">Especialista en React, Next.js y React Native.</p>
        </div>
        <div className="p-8 rounded-3xl border border-white/10 bg-white/5">
          <Database className="text-purple-400 mb-4" />
          <h3 className="text-xl font-bold mb-2">Data Science</h3>
          <p className="text-sm text-gray-400">Análisis y modelos predictivos con Python.</p>
        </div>
      </div>

      <Link href="/blog" className="mt-10 px-8 py-4 bg-white text-black rounded-full font-bold flex items-center hover:bg-blue-500 hover:text-white transition-all">
        Explorar mi Blog <ArrowRight className="ml-2" size={20} />
      </Link>
    </main>
  );
}