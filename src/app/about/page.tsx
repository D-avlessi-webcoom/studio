import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <Card className="overflow-hidden shadow-lg">
        <CardHeader className="text-center p-8 bg-primary/5">
          <CardTitle className="font-headline text-4xl tracking-tight">About Zone C Festival</CardTitle>
        </CardHeader>
        <CardContent className="p-8 space-y-6 text-lg text-foreground/80 leading-relaxed">
          <div className="relative w-full h-64 rounded-lg overflow-hidden border">
             <Image
                src="https://picsum.photos/800/400"
                alt="Joyful festival crowd"
                fill
                className="object-cover"
                data-ai-hint="festival crowd"
             />
          </div>
          <p>
            Welcome to the Zone C Christian Festival, an annual gathering dedicated to fellowship, worship, and spiritual growth. Our mission is to create an uplifting and inclusive environment where people from all walks of life can experience the love of Christ and connect with a vibrant community of believers.
          </p>
          <p>
            Throughout the festival, you'll find a variety of activities, including live music from contemporary Christian artists, inspiring speakers, workshops for all ages, and opportunities for prayer and reflection. It's a time for celebration, a time to deepen your faith, and a time to build lasting friendships.
          </p>
          <p>
            These digital tracts have been specially prepared to provide encouragement and share the core messages of our faith. We pray they are a blessing to you. We are so glad you're here and look forward to sharing this wonderful experience with you.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
