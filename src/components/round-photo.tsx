import Image from "next/image";

/** Photo ronde, comme sur la page « Qui servons-nous ». `name` est un chemin dans /public/images. */
export function RoundPhoto({ name, className = "size-16" }: { name: string; className?: string }) {
  return (
    <span aria-hidden className={`relative block shrink-0 overflow-hidden rounded-full border-2 border-brand/30 shadow-sm ${className}`}>
      <Image src={`/images/${name}.webp`} alt="" fill sizes="96px" className="object-cover" />
    </span>
  );
}
