// src/lib/mdx/utils.ts
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

const POSTS_PATH = path.join(process.cwd(), 'content/posts');

export interface PostMetadata {
  title: string;
  date: string;
  description: string;
  readingTime: string;
  slug: string;
}

// 1. Obtener todos los nombres de archivos (¡Esta faltaba!)
export function getPostSlugs() {
  // Verificamos si la carpeta existe para que no explote en el primer build
  if (!fs.existsSync(POSTS_PATH)) return [];
  return fs.readdirSync(POSTS_PATH).filter((file) => /\.mdx?$/.test(file));
}

// 2. Obtener los datos de un post específico
export function getPostBySlug(slug: string | undefined) {
  // 1. Si el slug no llega, salimos elegantemente
  if (!slug) return null;

 // 2. Ahora sí es seguro usar replace 
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(POSTS_PATH, `${realSlug}.mdx`);
  
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const stats = readingTime(content);

  return {
    slug: realSlug,
    meta: {
      ...data,
      readingTime: stats.text,
      slug: realSlug, // Aseguramos que el slug esté en la meta
    } as PostMetadata,
    content,
  };
}

// 3. Obtener todos los posts ordenados por fecha
export function getAllPosts() {
  const slugs = getPostSlugs();
  
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    // FILTRO CLAVE: Eliminamos los nulos antes de intentar leer la "meta"
    .filter((post) => post !== null) 
    .map((post) => post!.meta) // El "!" le dice a TS: "Tranquilo, ya filtré los nulos"
    .sort((post1, post2) => (post1.date > post2.date ? -1 : 1));

  return posts;
}