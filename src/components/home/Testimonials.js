import Reveal from "@/components/ui/Reveal";
import SwipeCarousel from "@/components/ui/SwipeCarousel";
import CountUp from "@/components/ui/CountUp";

const testimonialsData = [
  {
    text: "I was looking for a website that reflected the quality and professionalism of my car wash business, and they delivered exactly what I needed. The Seattle Pixels team created a sleek, modern design that not only looks great but also functions seamlessly. It was a smooth and collaborative process, and I am very happy with the results.",
    name: "Mushtak, Kent, USA",
    profilePic:
      "https://www.shutterstock.com/image-vector/man-character-face-avatar-glasses-260nw-562077406.jpg",
    role: "Car Wash Business Owner",
    rating: 5,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    text: "Seattle Pixels completely transformed my small business with their innovative approach. The design solutions they offered not only look amazing but are also highly effective in attracting customers. I'm thrilled with the results!",
    name: "Michael, USA",
    profilePic:
      "https://previews.123rf.com/images/metelsky/metelsky1904/metelsky190400021/121859823-male-avatar-icon-or-portrait-handsome-young-man-face-with-beard-vector-illustration.jpg",
    role: "Small Business Owner",
    rating: 5,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    text: "Seattle Pixels has taken my e-commerce website to the next level. Their modern techniques have improved user experience and conversion rates. The team Seattle Pixels is a game-changer in the web design industry",
    name: "Lisa, USA",
    profilePic:
      "https://easy-peasy.ai/cdn-cgi/image/quality=80,format=auto,width=700/https://fdczvxmwwjwpwbeeqcth.supabase.co/storage/v1/object/public/images/1d52d65a-d57f-4b68-b9fe-d7741ff6656c/4c4421c7-822a-46b9-8016-7c057f326af3.png",
    role: "E-commerce Store Owner",
    rating: 5,
    gradient: "from-orange-500 to-amber-500",
  },
];

function TestimonialCard({ t }) {
  return (
    <figure className="relative flex h-full flex-col rounded-3xl border border-base-300 bg-base-100 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <svg className="absolute right-5 top-5 h-10 w-10 text-primary/10" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
      </svg>
      <div className="text-lg tracking-wider text-warning" aria-label={`${t.rating} out of 5 stars`}>
        {"★".repeat(t.rating)}
      </div>
      <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-base-content/80">
        &ldquo;{t.text}&rdquo;
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-base-300 pt-4">
        <span className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br ${t.gradient} text-lg font-bold text-white shadow`}>
          {t.name.charAt(0)}
        </span>
        <div>
          <div className="font-bold text-base-content">{t.name}</div>
          <div className="text-sm text-base-content/60">{t.role}</div>
        </div>
      </figcaption>
    </figure>
  );
}

function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-base-200/60 py-20 lg:py-28">
      <div className="absolute -right-32 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Reviews</span>
          <h2 className="section-title">What our clients say</h2>
          <p className="mt-4 text-lg text-base-content/70">
            Don&apos;t just take our word for it.
          </p>
        </Reveal>

        <Reveal delay={150} className="mt-10">
          <SwipeCarousel label="Client reviews" autoPlay={5000}>
            {testimonialsData.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </SwipeCarousel>
        </Reveal>

        <Reveal className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-3xl font-extrabold text-primary"><CountUp end={50} suffix="+" /></div>
            <div className="text-sm text-base-content/60">Happy clients</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-primary"><CountUp end={100} suffix="%" /></div>
            <div className="text-sm text-base-content/60">Satisfaction</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-primary"><CountUp end={5} decimals={1} /></div>
            <div className="text-sm text-base-content/60">Average rating</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Testimonials;
