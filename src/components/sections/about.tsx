import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === "about-restaurant");

  return (
    <section id="about" className="py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
          <div className="flex items-center justify-center">
            {aboutImage && (
              <Card className="overflow-hidden shadow-lg">
                <CardContent className="p-0">
                  <Image
                    src={aboutImage.imageUrl}
                    alt={aboutImage.description}
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    data-ai-hint={aboutImage.imageHint}
                  />
                </CardContent>
              </Card>
            )}
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Our Story
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                SenjaResto was born from a passion for authentic Indonesian cuisine and a love for modern design. We believe that a meal is more than just food; it's an experience that should delight all the senses.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-headline text-2xl font-bold tracking-tighter">
                Concept & Vision
              </h3>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our vision is to be a sanctuary where guests can escape the hustle and bustle of the city. With a clean, minimalist ambiance and a menu that pays homage to our rich culinary heritage, we aim to create unforgettable moments, one dish at a time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
