import type { Metadata } from "next"
import { PostCard } from "@/components/blog/PostCard"
import { BLOG_POSTS_META } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Moving Tips & Resources",
  description:
    "Expert moving tips, packing guides, and moving checklists from the team at Tamimi Moving. Make your next move stress-free.",
}

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amber-brand text-sm font-semibold uppercase tracking-widest mb-3">Blog & Resources</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Moving Tips & Guides
          </h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto">
            Expert advice to make your move smoother. Packing tips, checklists, and everything in between.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            {["All", "Moving Tips", "Packing Guides", "Moving Checklists"].map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                  cat === "All"
                    ? "bg-navy text-white border-navy"
                    : "bg-white text-navy border-slate-200 hover:border-navy"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS_META.map((post) => (
              <PostCard key={post.slug} {...post} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to Move?</h2>
          <p className="text-slate-300 mb-6">Get a free quote and let our team handle the rest.</p>
          <a
            href="/pricing"
            className="inline-flex items-center gap-2 bg-amber-brand text-navy font-bold px-6 py-3 rounded-lg hover:bg-amber-light transition-colors"
          >
            Get Free Quote
          </a>
        </div>
      </section>
    </>
  )
}
