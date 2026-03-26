import PolyAIWidget from "@/components/PolyAIWidget";
import ScrollButton from "@/components/ScrollButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-950 text-white">
      {/* Hero */}
      <section
        className="relative h-screen flex flex-col items-center justify-center text-center px-6"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.7) 100%), url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <p className="uppercase tracking-[0.3em] text-amber-400 text-sm font-medium mb-4">
          PolyTravel Concierge
        </p>
        <h1 className="text-5xl md:text-7xl font-light leading-tight mb-6">
          Your world,<br />
          <span className="italic text-amber-300">perfectly arranged.</span>
        </h1>
        <p className="text-lg text-stone-300 max-w-xl mb-10">
          Tell us where you want to go. Our AI concierge handles every detail —
          flights, hotels, experiences — tailored entirely to you.
        </p>
        <ScrollButton targetId="destinations" />
      </section>

      {/* Destinations */}
      <section id="destinations" className="py-24 px-6 max-w-6xl mx-auto">
        <p className="uppercase tracking-[0.3em] text-amber-400 text-xs font-medium mb-3 text-center">
          Curated Escapes
        </p>
        <h2 className="text-3xl md:text-4xl font-light text-center mb-16">
          Where will you go next?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {destinations.map((d) => (
            <div
              key={d.name}
              className="group relative overflow-hidden"
              style={{ height: "380px" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={d.image}
                alt={d.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-xs uppercase tracking-widest text-amber-400 mb-1">
                  {d.region}
                </p>
                <h3 className="text-2xl font-light">{d.name}</h3>
                <p className="text-stone-300 text-sm mt-1">{d.tagline}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-stone-900 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="uppercase tracking-[0.3em] text-amber-400 text-xs font-medium mb-3 text-center">
            What We Do
          </p>
          <h2 className="text-3xl md:text-4xl font-light text-center mb-16">
            End-to-end luxury travel
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {services.map((s) => (
              <div key={s.title} className="text-center">
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-lg font-light mb-2">{s.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-800 py-8 px-6 text-center text-stone-500 text-xs">
        © 2026 PolyTravel Concierge · Powered by PolyAI
      </footer>

      {/* Chat Widget */}
      <PolyAIWidget />
    </main>
  );
}

const destinations = [
  {
    name: "Santorini",
    region: "Greece",
    tagline: "Cliffside sunsets & private villas",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
  },
  {
    name: "Kyoto",
    region: "Japan",
    tagline: "Ancient temples & ryokan retreats",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
  },
  {
    name: "Amalfi Coast",
    region: "Italy",
    tagline: "Coastal drives & fresh seafood",
    image:
      "https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?w=800&q=80",
  },
];

const services = [
  {
    icon: "✈️",
    title: "Private Flights",
    description:
      "First class and private jet arrangements to any destination worldwide.",
  },
  {
    icon: "🏨",
    title: "Luxury Hotels",
    description:
      "Hand-picked properties with exclusive perks and guaranteed upgrades.",
  },
  {
    icon: "🗺️",
    title: "Bespoke Itineraries",
    description:
      "Every detail planned around your preferences, pace, and passions.",
  },
];
