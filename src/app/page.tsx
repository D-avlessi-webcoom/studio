import Link from 'next/link';
import { tracts } from '@/data/tracts';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-background">
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          Spiritual Refreshment for Zone C
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground md:text-xl">
          Explore these messages of hope, love, and new beginnings prepared for you.
        </p>
      </section>

      <section className="container mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tracts.map((tract) => (
            <Link href={`/tracts/${tract.slug}`} key={tract.slug} className="group block">
              <Card className="h-full flex flex-col hover:shadow-primary/20 hover:shadow-xl hover:-translate-y-2 border-2 border-transparent hover:border-primary transition-all duration-300">
                <CardHeader className="items-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4 transition-colors duration-300">
                    <tract.icon className="w-10 h-10 text-primary" />
                  </div>
                  <CardTitle className="font-headline">{tract.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow text-center">
                  <CardDescription>{tract.summary}</CardDescription>
                </CardContent>
                <div className="p-6 pt-0 text-accent flex items-center justify-center font-semibold">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 transform transition-transform group-hover:translate-x-1" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
