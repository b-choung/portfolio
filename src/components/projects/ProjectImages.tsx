import Image from "next/image";

/** Images are the visual element — no surrounding card/caption box. */
export default function ProjectImages({ images }: { images: string[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-10">
      {images.map((src, i) => (
        <div key={i} className="relative aspect-video overflow-hidden rounded-xl">
          <Image
            src={src}
            alt={`Screenshot ${i + 1}`}
            fill
            className="object-cover hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
      ))}
    </div>
  );
}
