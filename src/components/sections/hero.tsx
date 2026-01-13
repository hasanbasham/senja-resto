import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-food");

  return (
    <section
      id="home"
      className="relative flex h-[calc(100vh-5rem)] min-h-[500px] w-full items-center justify-center"
    >
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex flex-col items-center text-center text-white">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          SenjaResto
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-neutral-200 md:text-xl">
          A culinary journey where modern meets tradition.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg">
            <Link href="#menu">View Menu</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="#contact">Reserve Table</Link>
          </Button>
        </div>
        <Link
          href="#about"
          className="absolute bottom-12 animate-bounce"
          aria-label="Scroll to next section"
        >
          <ArrowDown className="h-8 w-8 text-white" />
        </Link>
      </div>
    </section>
  );
}
