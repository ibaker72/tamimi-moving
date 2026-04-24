import Link from "next/link"
import Image from "next/image"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface PostCardProps {
  slug: string
  title: string
  date: string
  excerpt: string
  readTime: string
  category: string
  coverImage: string
}

export function PostCard({ slug, title, date, excerpt, readTime, category, coverImage }: PostCardProps) {
  return (
    <article className="group bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link href={`/blog/${slug}`}>
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={coverImage}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <Badge variant="amber">{category}</Badge>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
            <span className="flex items-center gap-1">
              <Calendar size={12} /> {date}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {readTime}
            </span>
          </div>
          <h3 className="font-bold text-navy text-lg leading-snug mb-2 group-hover:text-amber-brand transition-colors">
            {title}
          </h3>
          <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">{excerpt}</p>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-brand group-hover:gap-2.5 transition-all">
            Read More <ArrowRight size={14} />
          </span>
        </div>
      </Link>
    </article>
  )
}
