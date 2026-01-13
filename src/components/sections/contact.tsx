import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import Link from "next/link";

const contactInfo = [
  {
    icon: <MapPin className="h-6 w-6 text-primary" />,
    title: "Address",
    value: "Jl. Senja No. 123, Jakarta, Indonesia",
  },
  {
    icon: <Clock className="h-6 w-6 text-primary" />,
    title: "Opening Hours",
    value: "Mon - Sun: 11:00 AM - 10:00 PM",
  },
  {
    icon: <Mail className="h-6 w-6 text-primary" />,
    title: "Email",
    value: "hello@senjaresto.com",
    href: "mailto:hello@senjaresto.com",
  },
  {
    icon: <Phone className="h-6 w-6 text-primary" />,
    title: "Phone",
    value: "+62 812 3456 7890",
    href: "tel:+6281234567890",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
              Get In Touch
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We'd love to hear from you. Whether it's for reservations, feedback,
              or inquiries, here's how you can reach us.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Contact Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {contactInfo.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-muted-foreground transition-colors hover:text-primary"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-muted-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
              <div className="flex gap-4 pt-4">
                <Button asChild className="flex-1">
                  <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp
                  </a>
                </Button>
                <Button asChild variant="secondary" className="flex-1">
                  <a href="mailto:hello@senjaresto.com">
                    <Mail className="mr-2 h-4 w-4" />
                    Email Us
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card className="overflow-hidden">
            <div className="h-full min-h-[400px] bg-muted flex items-center justify-center">
              <div className="text-center p-4">
                <MapPin className="mx-auto h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">
                  Google Maps Embed Placeholder
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
