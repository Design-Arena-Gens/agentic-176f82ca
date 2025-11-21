import Image from "next/image";

type PhotoCategory = "full-body" | "side-profile" | "detail";

type Photo = {
  id: string;
  title: string;
  angle: string;
  category: PhotoCategory;
  description: string;
  location: string;
  src: string;
  alt: string;
};

const photos: Photo[] = [
  {
    id: "yellow-sedan-front",
    title: "Sunlit Arrival",
    angle: "Front three-quarter",
    category: "full-body",
    description:
      "Full-body portrait of a professional man beside a yellow sedan, framed to capture both subject and vehicle in natural daylight.",
    location: "Downtown boulevard",
    src: "https://images.unsplash.com/photo-1745487779714-e0f29a6343a4?auto=format&fit=crop&w=1600&q=80",
    alt: "Man poses next to a yellow car.",
  },
  {
    id: "blue-coupe-front",
    title: "Coastal Confidence",
    angle: "Front wide shot",
    category: "full-body",
    description:
      "Full-length shot showing a woman beside a vintage blue coupe with a clean horizon and soft afternoon light.",
    location: "Seaside overlook",
    src: "https://images.unsplash.com/photo-1760551734429-233070adf6e9?auto=format&fit=crop&w=1600&q=80",
    alt: "A woman stands by a vintage blue car.",
  },
  {
    id: "white-sedan-profile",
    title: "Executive Side Profile",
    angle: "Side view",
    category: "side-profile",
    description:
      "Side-on frame that highlights the sedan's profile while the subject maintains a poised stance beside the driver door.",
    location: "Business district plaza",
    src: "https://images.unsplash.com/photo-1630400486879-3ad6cf5add97?auto=format&fit=crop&w=1600&q=80",
    alt: "Man in a black coat standing beside a white car during daytime.",
  },
  {
    id: "sunset-red-profile",
    title: "Evening Elegance",
    angle: "Side three-quarter",
    category: "side-profile",
    description:
      "Warm sunset lighting on a red coupe with the subject positioned at the rear quarter for a stylish profile capture.",
    location: "Historic city street",
    src: "https://images.unsplash.com/photo-1618679522429-72ef1d31af31?auto=format&fit=crop&w=1600&q=80",
    alt: "Woman in black long sleeve shirt and black skirt standing beside red car during daytime.",
  },
  {
    id: "black-coupe-close",
    title: "Detail Highlight",
    angle: "Tight waist-up",
    category: "detail",
    description:
      "Closer composition emphasizing styling details while keeping the glossy black coupe in frame for context.",
    location: "Private driveway",
    src: "https://images.unsplash.com/photo-1622024187351-5710da3fa72b?auto=format&fit=crop&w=1600&q=80",
    alt: "A woman in a black top leaning on a car.",
  },
  {
    id: "countryside-stance",
    title: "Rural Vignette",
    angle: "Full-body landscape",
    category: "full-body",
    description:
      "Wide shot capturing a relaxed stance next to a travel-ready hatchback against an open countryside backdrop.",
    location: "Countryside roadway",
    src: "https://images.unsplash.com/photo-1558985267-b577668bb225?auto=format&fit=crop&w=1600&q=80",
    alt: "Man standing near car.",
  },
  {
    id: "executive-lean",
    title: "Executive Lean",
    angle: "Three-quarter medium",
    category: "detail",
    description:
      "Medium crop that draws attention to attire and facial expression while incorporating the sedan's front fascia.",
    location: "Corporate campus",
    src: "https://images.unsplash.com/photo-1763568469368-05f8760ffc23?auto=format&fit=crop&w=1600&q=80",
    alt: "Man leaning on a black car outdoors.",
  },
  {
    id: "convertible-overlook",
    title: "Weekend Getaway",
    angle: "Rear three-quarter",
    category: "side-profile",
    description:
      "Dynamic rear angle that captures both the subject and convertible with sweeping views of the surrounding landscape.",
    location: "Scenic overlook",
    src: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1600&q=80",
    alt: "Man leaning on a convertible sports car with a scenic backdrop.",
  },
];

const categoryCopy: Record<PhotoCategory, string> = {
  "full-body":
    "Captures the entire subject alongside the vehicle to showcase proportions, outfit styling, and stance.",
  "side-profile":
    "Highlights vehicle lines and subject posture with side or rear three-quarter compositions.",
  detail:
    "Closer crops focusing on expressions, interactions with the vehicle, and refined styling details.",
};

export default function Home() {
  return (
    <div className="bg-neutral-100 text-neutral-900">
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 pb-24 pt-12 sm:px-10 lg:px-16">
        <header className="grid gap-6 text-balance md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-12">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Person & Vehicle Gallery
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              Multi-angle photo set featuring a professional subject alongside a
              premium vehicle.
            </h1>
            <p className="text-lg text-neutral-600">
              Eight curated photographs captured in natural light to cover the
              full brief: wide establishing frames, classic side profiles, and
              intimate detail shots that emphasize both the subject and the car.
            </p>
          </div>
          <div className="rounded-3xl border border-neutral-200 bg-white/80 p-6 shadow-sm backdrop-blur">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Shot List Overview
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-neutral-700">
              <li>• 3× full-body compositions for front and landscape coverage</li>
              <li>• 3× side-profile frames emphasizing vehicle lines</li>
              <li>• 2× close-in details highlighting interaction and styling</li>
              <li>• All imagery photographed outdoors with natural ambient light</li>
            </ul>
          </div>
        </header>

        <section className="grid gap-5 md:grid-cols-3">
          {(Object.keys(categoryCopy) as PhotoCategory[]).map((category) => (
            <article
              key={category}
              className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-base font-semibold capitalize text-neutral-900">
                {category.replace("-", " ")}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {categoryCopy[category]}
              </p>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          {photos.map((photo) => (
            <article
              key={photo.id}
              className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] bg-neutral-200">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                  priority={photo.category === "full-body"}
                />
              </div>
              <div className="space-y-3 p-6">
                <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
                  <span>{photo.angle}</span>
                  <span>{photo.location}</span>
                </div>
                <h3 className="text-xl font-semibold text-neutral-900">
                  {photo.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-600">
                  {photo.description}
                </p>
                <div className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
                  {photo.category.replace("-", " ")}
                </div>
              </div>
            </article>
          ))}
        </section>

        <footer className="rounded-3xl border border-neutral-200 bg-white/80 p-8 text-sm text-neutral-600 shadow-sm backdrop-blur">
          <h2 className="text-base font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Delivery Notes
          </h2>
          <p className="mt-3 leading-relaxed">
            Each image is optimized at 1600px on the long edge to balance sharp
            detail with web performance. Files are ready for download or
            hand-off to post-production, with consistent color grading and
            natural backgrounds that keep the focus on the subject and vehicle.
          </p>
        </footer>
      </main>
    </div>
  );
}
