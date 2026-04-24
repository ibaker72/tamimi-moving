import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Calendar, Clock, ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BLOG_POSTS_META } from "@/lib/constants"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return BLOG_POSTS_META.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = BLOG_POSTS_META.find((p) => p.slug === slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
  }
}

const POST_CONTENT: Record<string, string[]> = {
  "10-tips-for-moving-day": [
    "Moving day is one of the most exciting — and stressful — experiences you'll have. With the right preparation, you can turn a chaotic day into a smooth transition. Here are 10 tips our professional movers swear by.",
    "**1. Start Early** — Begin your moving day as early as possible. More time means less rushing, which means less chance of accidents and forgotten items.",
    "**2. Pack an Essentials Box** — The night before, pack a box with everything you'll need immediately at your new home: toiletries, a change of clothes, medications, phone chargers, and important documents.",
    "**3. Disassemble Furniture in Advance** — Beds, shelving units, and large tables take time. Have them disassembled the night before so your movers can get straight to work.",
    "**4. Label Every Box Clearly** — Write the room name AND a brief description on every box. 'Kitchen — Plates & Glasses' is infinitely more helpful than just 'Kitchen.'",
    "**5. Take Photos Before Disconnecting Electronics** — Photograph the back of your TV, gaming consoles, and computers before unplugging cables. You'll thank yourself during setup.",
    "**6. Protect Your Floors** — Ask your movers to use floor runners and furniture sliders. Scratches on hardwood floors are painful (and expensive).",
    "**7. Keep Kids & Pets Organized** — Moving day is chaotic. Arrange for children and pets to be cared for elsewhere if possible, keeping the pathway clear for movers.",
    "**8. Keep Payment & Tip Ready** — If you're paying by check or cash, have it ready. And don't forget to tip your movers — they work hard!",
    "**9. Do a Final Walkthrough** — Before the truck leaves, walk through every room, closet, cabinet, and outdoor space. Check under beds and in garage corners.",
    "**10. Celebrate!** — You did it. Order pizza, pour a drink, and take a moment to appreciate your new home. The boxes can wait until tomorrow.",
  ],
  "how-to-pack-fragile-items": [
    "Fragile items are the number one cause of moving-related stress. With the right materials and technique, you can ensure your most delicate belongings arrive safely. Here's how our professional packers do it.",
    "**Use the Right Materials** — Invest in proper packing supplies: bubble wrap, packing paper (not newspaper — the ink transfers), dish dividers for plates, and sturdy double-walled boxes.",
    "**Wrap Each Item Individually** — Every glass, plate, and ceramic piece should be wrapped individually. Never pack fragile items directly against each other.",
    "**Pack Plates Vertically** — Counter-intuitively, plates should be packed standing upright, like records in a crate. This position distributes pressure more evenly and significantly reduces breakage.",
    "**Fill Every Gap** — Use crumpled packing paper or foam peanuts to fill any empty space in the box. Items should have absolutely no room to shift or bounce.",
    "**Double-Box Valuable Items** — For artwork, mirrors, or especially valuable items, use two boxes. Place the wrapped item in a box, then place that box inside a larger box with padding around it.",
    "**Label FRAGILE on All Sides** — Don't just label the top. Write 'FRAGILE' and 'THIS SIDE UP' on at least three sides of the box so it's visible no matter how it's handled.",
    "**Carry Truly Irreplaceable Items Yourself** — Family heirlooms, artwork you couldn't replace, or anything with extreme sentimental value? Transport it yourself, not in the moving truck.",
  ],
  "moving-checklist": [
    "Whether you're moving across town or across the country, a detailed checklist is the difference between a smooth move and a stressful one. Here's your week-by-week guide starting 8 weeks out.",
    "**8 Weeks Before Moving Day** — Research and book your moving company. Get at least 3 quotes. Start decluttering — donate, sell, or discard anything you won't need in your new home.",
    "**6 Weeks Before** — Order packing supplies: boxes, tape, bubble wrap, markers. Start packing non-essentials: books, seasonal items, decor, extra linens.",
    "**4 Weeks Before** — Notify important parties of your address change: USPS, bank, employer, subscriptions. Schedule disconnection/connection of utilities at both addresses.",
    "**2 Weeks Before** — Pack most items, leaving only daily essentials. Confirm all logistics with your moving company. Return library books, borrowed items.",
    "**1 Week Before** — Pack your 'Essentials Box' (see above). Defrost your refrigerator. Disassemble any furniture that needs to be moved.",
    "**Moving Day** — Be present and available. Walk your movers through the home. Check every room before the truck leaves.",
    "**After Moving** — Update your driver's license and car registration. Connect with neighbors. Set up utilities and internet. And most importantly — make it feel like home!",
  ],
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = BLOG_POSTS_META.find((p) => p.slug === slug)
  if (!post) notFound()

  const content = POST_CONTENT[slug] ?? []
  const otherPosts = BLOG_POSTS_META.filter((p) => p.slug !== slug)

  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-brand text-sm mb-6 transition-colors">
            <ArrowLeft size={15} /> Back to Blog
          </Link>
          <Badge variant="amber" className="mb-4">{post.category}</Badge>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-slate-400 text-sm">
            <span className="flex items-center gap-1.5"><Calendar size={14} /> {post.date}</span>
            <span>·</span>
            <span className="flex items-center gap-1.5"><Clock size={14} /> {post.readTime}</span>
          </div>
        </div>
      </section>

      {/* Cover image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-8">
        <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[16/9]">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Content + Sidebar */}
      <section className="py-8 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Article */}
            <article className="lg:col-span-2 prose prose-slate max-w-none">
              {content.map((paragraph, i) => (
                <p key={i} className="text-slate-700 leading-relaxed mb-4 text-base">
                  {paragraph.startsWith("**") ? (
                    <span>
                      <strong className="text-navy">{paragraph.match(/\*\*(.*?)\*\*/)?.[1]}</strong>
                      {paragraph.replace(/\*\*(.*?)\*\*/, "")}
                    </span>
                  ) : (
                    paragraph
                  )}
                </p>
              ))}
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              {/* CTA */}
              <div className="bg-navy rounded-2xl p-6 mb-6 sticky top-24">
                <h3 className="text-white font-bold text-lg mb-2">Ready to Move?</h3>
                <p className="text-slate-300 text-sm mb-4">Get a free quote from our professional team. No obligation.</p>
                <Button className="w-full" asChild>
                  <Link href="/pricing">Get Free Quote <ArrowRight size={16} /></Link>
                </Button>
              </div>

              {/* Related posts */}
              <div>
                <h3 className="font-bold text-navy mb-4">More Articles</h3>
                <div className="space-y-4">
                  {otherPosts.map((p) => (
                    <Link key={p.slug} href={`/blog/${p.slug}`} className="flex gap-3 group">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                        <Image src={p.coverImage} alt={p.title} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-navy group-hover:text-amber-brand transition-colors leading-snug">
                          {p.title}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">{p.readTime}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
