import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <Card className="overflow-hidden shadow-lg rounded-xl">
        <CardHeader className="text-center p-8 bg-secondary/5">
          <CardTitle className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight">À propos de Zone C</CardTitle>
        </CardHeader>
        <CardContent className="p-8 space-y-6 text-lg text-foreground/80 leading-relaxed">
          <div className="relative w-full h-64 rounded-lg overflow-hidden border">
             <Image
                src="https://picsum.photos/800/400"
                alt="Foule joyeuse d'un festival"
                fill
                className="object-cover"
                data-ai-hint="festival crowd"
             />
          </div>
          <p>
            Bienvenue au Festival Chrétien Zone C, un rassemblement annuel dédié à la communion, à l'adoration et à la croissance spirituelle. Notre mission est de créer un environnement édifiant et inclusif où les gens de tous horizons peuvent expérimenter l'amour du Christ et se connecter avec une communauté dynamique de croyants.
          </p>
          <p>
            Tout au long du festival, vous trouverez une variété d'activités, y compris de la musique live d'artistes chrétiens contemporains, des conférenciers inspirants, des ateliers pour tous les âges et des opportunités de prière et de réflexion. C'est un temps de célébration, un temps pour approfondir votre foi et un temps pour nouer des amitiés durables.
          </p>
          <p>
            Ces traités numériques ont été spécialement préparés pour encourager et partager les messages fondamentaux de notre foi. Nous prions qu'ils soient une bénédiction pour vous. Nous sommes si heureux que vous soyez ici et nous nous réjouissons de partager cette merveilleuse expérience avec vous.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
