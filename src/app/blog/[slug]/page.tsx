import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
      <Link href="/blog" className="text-sm text-accent hover:underline">
        ← Retour au blog
      </Link>
      <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mt-6 mb-8">
        <Image src={post.image} alt={post.title} fill className="object-cover" priority />
      </div>
      <time className="text-sm text-muted">
        {new Date(post.date).toLocaleDateString("fr-FR", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </time>
      <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-4">{post.title}</h1>
      <p className="mt-8 text-muted leading-relaxed">{post.excerpt}</p>
      <p className="mt-6 leading-relaxed">
        Chez Tableau Mural Sénégal, nous accompagnons nos clients pour choisir le support
        et le format idéal. Que vous optiez pour le sous verre premium, le canva moderne
        ou le forex économique, chaque tableau est imprimé en haute définition et livré
        sous 24 à 48 heures partout au Sénégal.
      </p>
      <Link href="/boutique" className="btn-primary mt-10 inline-flex">
        Voir la boutique →
      </Link>
    </article>
  );
}
