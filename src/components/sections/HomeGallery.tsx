import Slideshow from "../Slideshow";

const items = [
  { src: "/photos/agadir-1.jpg", label: "Agadir" },
  { src: "/photos/agadir-2.jpg", label: "Agadir" },
  { src: "/photos/agadir-3.jpg", label: "Agadir" },
  { src: "/photos/agadir-4.jpg", label: "Agadir" },
  { src: "/photos/agadir-5.jpg", label: "Côte du Souss" },
  { src: "/photos/agadir-6.jpg", label: "Côte du Souss" },
  { src: "/photos/agadir-7.jpg", label: "Région du Souss" },
  { src: "/photos/agadir-8.jpg", label: "Région du Souss" },
  { src: "/photos/agadir-9.jpg", label: "Région du Souss" },
  { src: "/photos/agadir-10.jpg", label: "Région du Souss" },
];

export default function HomeGallery() {
  return (
    <section className="border-t bg-white">
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-ink tracking-tight">
              Le Souss en images
            </h2>
            <p className="mt-2 text-ink/70 max-w-2xl">
              Une présence locale à Agadir, un service professionnel et un suivi rigoureux.
            </p>
          </div>

          <div className="hidden md:block h-px flex-1 bg-gold/30" />
        </div>

        {/* Slideshow */}
        <div className="mt-10 h-[340px] lg:h-[520px]">
          <Slideshow slides={items} intervalMs={3500} />
        </div>

        <p className="mt-8 text-sm text-ink/60">Photos : Agadir & Région du Souss.</p>
      </div>
    </section>
  );
}
