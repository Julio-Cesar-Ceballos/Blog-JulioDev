import { getPostBySlug, getPostSlugs } from '@/lib/mdx/utils';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';
import Link from 'next/link';

// Importamos tus componentes personalizados
import DataChart from '@/components/mdx/DataChart';
import SuperDemo from '@/components/mdx/SuperDemo';
import { ArrowRight } from 'lucide-react';

// 1. Configuramos los componentes que estarán disponibles en el MDX
const mdxComponents = {
  DataChart,
  SuperDemo,
  // Aquí puedes añadir más: Gráficos, Tablas personalizadas, etc.
};

// 2. Generamos los parámetros estáticos (SEO & Velocidad extrema)
export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.mdx$/, ''),
  }));
}

// 3. Generamos Metadatos dinámicos para Google, LinkedIn, etc.
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  return {
    title: `${post.meta.title} | Mi Blog Pro`,
    description: post.meta.description,
    openGraph: {
      title: post.meta.title,
      description: post.meta.description,
      type: 'article',
      publishedTime: post.meta.date,
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  // ¡CLAVE! En Next.js 15+ hay que esperar a los params
  const { slug } = await params; 

  if (!slug) notFound();
  
  const post = getPostBySlug(slug);

  if (!post) notFound();

  if (!post) return <div>Post no encontrado</div>;

  return (
    <article className="min-h-screen bg-[#050505] text-gray-200 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Botón Volver */}
<Link 
  href="/blog" 
  className="group mt-10 px-8 py-4 bg-black text-white rounded-full font-bold flex items-center hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/20"
>
  Explorar mi Blog 
  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
</Link>

        {/* Header del Post */}
        <header className="mb-12 border-b border-gray-800 pb-12">
          <div className="flex items-center space-x-4 mb-6">
            <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono border border-blue-500/20">
              {post.meta.date}
            </span>
            <span className="text-gray-500 text-xs font-mono italic">
              {post.meta.readingTime}
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">
            {post.meta.title}
          </h1>
        </header>

        {/* Contenido Renderizado */}
        <div className="prose prose-invert prose-blue max-w-none 
          prose-headings:font-bold prose-a:text-blue-400 prose-code:text-purple-400 
          prose-img:rounded-2xl prose-pre:bg-[#0a0a0a] prose-pre:border prose-pre:border-gray-800">
          
          <MDXRemote 
            source={post.content} 
            components={mdxComponents} 
          />
        </div>
      </div>
    </article>
  );
}