import { notFound } from 'next/navigation';
import Link from 'next/link';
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
      <Tabs defaultValue={slug} className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto -mb-2">
          {tracts.map((navTract) => (
            <TabsTrigger value={navTract.slug} asChild key={navTract.slug} className="whitespace-normal h-full py-2 data-[state=active]:shadow-md">
              <Link href={`/tracts/${navTract.slug}`}>{navTract.title}</Link>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <article>
        <Card className="mt-8 shadow-lg rounded-t-none md:rounded-t-lg">
          <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6">
            <div className="space-y-1.5">
              <CardTitle className="font-headline text-3xl md:text-4xl">{tract.title}</CardTitle>
            </div>
            <div className="p-3 bg-primary/10 rounded-full flex-shrink-0">
              <tract.icon className="w-8 h-8 text-primary" />
            </div>
          </CardHeader>
          <CardContent className="p-6 pt-0 space-y-6">
            <div className="text-lg text-foreground/90 whitespace-pre-wrap leading-relaxed">
              {tract.content}
            </div>
            <TractActions title={tract.title} content={tract.content} />
          </CardContent>
        </Card>
      </article>
    </div>
  );
}
