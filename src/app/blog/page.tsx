import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/data";

export const metadata = {
  title: "Blog Déco | Tableau Mural Sénégal",
  description: "Conseils déco, inspiration et guides pour choisir votre tableau mural.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl font-semibold">Blog Déco</h1>
        <p className="mt-4 text-muted">Inspiration et conseils pour sublimer votre intérieur</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.slug} className="card card-hover overflow-hidden">
            <div className="relative aspect-[16/10]">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-6">
              <time className="text-xs text-muted">
                {new Date(post.date).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
              <h2 className="font-serif text-lg font-semibold mt-2">{post.title}</h2>
              <p className="mt-2 text-sm text-muted line-clamp-2">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-4 inline-block text-sm text-accent font-medium hover:underline"
              >
                Lire l&apos;article →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
