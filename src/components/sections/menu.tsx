import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { menuItems } from "@/lib/data";
import type { MenuItem } from "@/lib/data";

const menuCategories = ["Main Courses", "Appetizers", "Desserts", "Beverages"];

export default function Menu() {
  return (
    <section id="menu" className="bg-secondary py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
              From Our Kitchen
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore our curated selection of dishes, crafted with the freshest
              ingredients and a passion for flavor.
            </p>
          </div>
        </div>
        <Tabs defaultValue="Main Courses" className="mt-12">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
            {menuCategories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
          {menuCategories.map((category) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {menuItems
                  .filter((item) => item.category === category)
                  .map((item: MenuItem) => (
                    <Card key={item.id} className="overflow-hidden transition-all hover:shadow-lg">
                      <CardContent className="p-0">
                        <Image
                          src={item.image.imageUrl}
                          alt={item.image.description}
                          width={600}
                          height={400}
                          className="h-48 w-full object-cover"
                          data-ai-hint={item.image.imageHint}
                        />
                      </CardContent>
                      <CardHeader>
                        <CardTitle>{item.name}</CardTitle>
                        <CardDescription className="pt-2">
                          {item.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-lg font-semibold text-primary">
                          {item.price}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
