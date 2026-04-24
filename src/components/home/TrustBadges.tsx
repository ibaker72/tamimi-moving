import { Shield, Star, Award, Users, Heart } from "lucide-react"

const badges = [
  {
    icon: Award,
    title: "BBB Accredited",
    subtitle: "A+ Rating",
  },
  {
    icon: Shield,
    title: "Licensed & Insured",
    subtitle: "TX-MOV-2024",
  },
  {
    icon: Star,
    title: "5-Star Reviews",
    subtitle: "Google & Yelp",
  },
  {
    icon: Users,
    title: "500+ Moves",
    subtitle: "Happy Customers",
  },
  {
    icon: Heart,
    title: "Family Owned",
    subtitle: "Since 2018",
  },
]

export function TrustBadges() {
  return (
    <section className="bg-slate-50 border-y border-slate-100 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-0 lg:divide-x lg:divide-slate-200">
          {badges.map((badge) => (
            <div
              key={badge.title}
              className="flex items-center gap-3 px-6 py-2"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-brand/10 border border-amber-brand/20 flex items-center justify-center shrink-0">
                <badge.icon size={20} className="text-amber-brand" />
              </div>
              <div>
                <p className="text-sm font-bold text-navy leading-tight">{badge.title}</p>
                <p className="text-xs text-slate-500">{badge.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
