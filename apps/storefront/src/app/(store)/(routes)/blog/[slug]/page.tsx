import MDXComponents from '@/components/native/mdx/MDXComponents'
import { Separator } from '@/components/native/separator'
import {
   JsonLd,
   SITE_URL,
   breadcrumbList,
} from '@/components/seo/json-ld'
import prisma from '@/lib/prisma'
import { format, parseISO } from 'date-fns'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'

export const dynamicParams = false

export async function generateStaticParams() {
   const blogs = await prisma.blog.findMany({ select: { slug: true } })
   return blogs.map((b) => ({ slug: b.slug }))
}

export async function generateMetadata({
   params,
}: {
   params: Promise<{ slug: string }>
}): Promise<Metadata> {
   const { slug } = await params
   const blog = await prisma.blog.findUnique({ where: { slug } })

   if (!blog) return { title: 'Guide not found' }

   return {
      title: blog.title,
      description: blog.description,
      keywords: blog.keywords,
      alternates: { canonical: `/blog/${blog.slug}` },
      openGraph: { images: [blog.image] },
   }
}

export default async function Blog({ params }: { params: Promise<{ slug: string }> }) {
   const { slug } = await params
   const blog = await prisma.blog.findUnique({
      where: {
         slug,
       },
       include: { author: true },
    })

   if (!blog) notFound()

   const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: blog.title,
      description: blog.description,
      image: blog.image.startsWith('http')
         ? [blog.image]
         : [`${SITE_URL}${blog.image}`],
      author: { '@type': 'Person', name: blog.author?.name ?? 'GreenDeskStudio' },
      datePublished: new Date(blog.createdAt).toISOString(),
      dateModified: new Date(blog.updatedAt).toISOString(),
      mainEntityOfPage: `${SITE_URL}/blog/${blog.slug}`,
   }

   const recommendations = await prisma.blog.findMany({
      where: { slug: { not: slug } },
      include: { author: true },
      take: 3,
   })

   return (
      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
         <JsonLd data={articleSchema} />
         <JsonLd
            data={breadcrumbList([
               { name: 'Home', path: '/' },
               { name: 'Blog', path: '/blog' },
               { name: blog.title, path: `/blog/${blog.slug}` },
            ])}
         />
         <Content blog={blog} />
         <Recomendations recommendations={recommendations} />
      </div>
   )
}

function Content({ blog }) {
   const { title, updatedAt } = blog

   return (
      <div className="rounded-lg bg-white p-6 text-justify text-neutral-900 dark:bg-neutral-800 dark:text-neutral-200 md:col-span-3">
          <h1 className="mb-1 text-3xl font-medium">{title}</h1>
          <p className="mt-2 text-sm font-medium text-neutral-400">
             Last updated {format(new Date(updatedAt), 'MMMM d, yyyy')}
          </p>
         <Separator />
         <MDXRemote
            source={blog.content ?? ''}
            components={MDXComponents}
            options={{ blockJS: false }}
         />
      </div>
   )
}

function Recomendations({ recommendations }) {
   return (
      <div className="col-span-1">
         {recommendations.map((rec) => {
            const { slug, author, createdAt, updatedAt, title, image } = rec

            return (
               <div key={rec.slug} className="mb-4 w-full">
                  <Link href={`/blog/${slug}`}>
                     <div className="w-full rounded-lg border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800">
                        <div className="relative h-40 w-full">
                           <Image
                              className="rounded-t-lg"
                              src={image}
                              alt={`${title} - buying guide cover`}
                              fill
                              sizes="(min-width: 768px) 25vw, 100vw"
                              loading="lazy"
                              style={{ objectFit: 'cover' }}
                           />
                        </div>
                        <div className="p-5">
                           <div className="w-full">
                              <h5 className="mb-3 text-justify font-medium tracking-tight text-neutral-900 dark:text-white">
                                 {title}
                              </h5>
                               <p className="block text-sm text-neutral-700 dark:text-neutral-400">
                                  <span>
                                     {author?.name} ·{' '}
                                     {format(new Date(createdAt), 'MMM d, yyyy')}
                                  </span>
                               </p>
                           </div>
                        </div>
                     </div>
                  </Link>
               </div>
            )
         })}
      </div>
   )
}
