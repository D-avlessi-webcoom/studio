import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { tracts } from '@/data/tracts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import TractActions from '@/components/TractActions';

export async function generateStaticParams() {
  return tracts.map((tract) => ({
    slug: tract.slug,
  }));
}

interface TractPageProps {
  params: {
    slug: string;
  };
}

export default function TractPage({ params }: TractPageProps) {
  const { slug } = params;
  const tract = tracts.find((t) => t.slug === slug);

  if (!tract) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
       <Tabs defaultValue={slug} className="w-full mb-8">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
          {tracts.map((navTract) => (
            <TabsTrigger value={navTract.slug} asChild key={navTract.slug} className="whitespace-normal h-full py-2.5 text-sm">
              <Link href={`/tracts/${navTract.slug}`}>{navTract.title}</Link>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <article>
        <Card className="shadow-lg rounded-xl overflow-hidden">
          <div className="relative w-full h-56 bg-secondary">
            <Image
              src="https://picsum.photos/1200/400"
              alt={`Illustration pour ${tract.title}`}
              fill
              className="object-cover"
              data-ai-hint="abstract geometric"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-secondary/20" />
            <div className="absolute bottom-6 left-6 p-4 bg-primary/10 rounded-xl border border-primary/20 backdrop-blur-sm">
               <tract.icon className="w-10 h-10 text-primary" />
            </div>
          </div>
          <CardHeader className="p-8">
            <CardTitle className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight">{tract.title}</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-0 space-y-6">
            <div className="prose prose-lg max-w-none text-foreground/90 whitespace-pre-wrap leading-relaxed">
              {tract.content}
            </div>
            <TractActions title={tract.title} content={tract.content} />
          </CardContent>
        </Card>
      </article>
    </div>
  );
}
