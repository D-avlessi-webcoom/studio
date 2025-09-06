import Link from 'next/link';
import { tracts } from '@/data/tracts';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="bg-background">
      <section className="container mx-auto px-4 py-12 sm:py-16 md:py-20 text-center">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          Rafraîchissement Spirituel pour la Zone C
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground md:text-xl">
          Explorez ces messages d'espoir, d'amour et de nouveaux départs préparés pour vous.
        </p>
      </section>

      <section className="container mx-auto px-4 pb-16 sm:pb-20 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tracts.map((tract) => (
            <Link href={`/tracts/${tract.slug}`} key={tract.slug} className="group block">
              <Card className="h-full flex flex-col bg-card hover:shadow-primary/10 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 rounded-xl overflow-hidden">
                <CardHeader className="p-6">
                  <div className="w-16 h-16 flex items-center justify-center bg-primary/10 rounded-xl mb-4 transition-colors duration-300">
                    <tract.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-2xl font-bold">{tract.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow px-6 pb-6">
                  <CardDescription className="text-base">{tract.summary}</CardDescription>
                </CardContent>
                <div className="px-6 pb-6 mt-auto">
                    <Button variant="secondary" className="w-full justify-between">
                      Lire la suite
                      <ArrowRight className="h-4 w-4 transform transition-transform group-hover:translate-x-1" />
                    </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
