import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The Agentic built something we could not have built ourselves. Not because we lacked ideas, but because we lacked the architecture to make those ideas work at scale. They delivered that architecture.",
    name: "Kara",
    title: "Co-founder, Narratize",
    avatar: "/avatar-kara.jpg",
  },
  {
    quote: "We went from struggling to keep up with demand to operating ahead of it. That is the difference intelligent automation makes when it is built specifically for your workflow.",
    name: "Scott",
    title: "Head of Operations, Friendly Paws",
    avatar: "/avatar-scott.jpg",
  },
  {
    quote: "The AI understands our customers better than any scripted chatbot ever could. It handles rescheduling, pricing questions, and appointment bookings like a trained team member.",
    name: "Elle",
    title: "Head of Customer Operations, PetsFirst",
    avatar: "/avatar-elle.jpg",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#111122] py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10 text-center">
          <p className="text-[13px] uppercase tracking-[0.2em] text-sky-blue font-semibold mb-3">
            Client Voices
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
            What our partners say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group relative rounded-xl p-5 sm:p-6 border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-sky-blue/40 hover:shadow-[0_12px_40px_rgba(0,168,232,0.12)]"
            >
              <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r from-sky-blue/40 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <Quote className="w-5 h-5 text-sky-blue/40 mb-3 rotate-180" />

              <p className="text-sm text-white/80 leading-relaxed mb-5">
                {t.quote}
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-sky-blue/30"
                />
                <div>
                  <p className="text-sm font-bold text-white">{t.name}</p>
                  <p className="text-[11px] text-white/50">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
} 