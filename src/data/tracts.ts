import { type LucideIcon, BookOpenCheck, Users, Wallet, HeartHandshake } from 'lucide-react';

export interface Tract {
  slug: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  content: string;
}

export const tracts: Tract[] = [
  {
    slug: 'dieu-le-sexe-et-toi',
    title: 'Dieu, le sexe et toi',
    icon: HeartHandshake,
    summary: "Découvrez une perspective biblique sur la sexualité et l'intimité.",
    content: `Dans un monde où l'amour est souvent conditionnel, découvrez un amour pur, infini et donné gratuitement. C'est un amour qui vous voit tel que vous êtes et vous embrasse sans réserve. C'est un amour divin, une promesse d'acceptation et de grâce.
    
Jean 3:16 dit : "Car Dieu a tant aimé le monde qu'il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu'il ait la vie éternelle." C'est la pierre angulaire d'un amour qui transcende la compréhension humaine. Il n'est ni mérité, ni gagné ; c'est un don.
    
Ce traité vous invite à explorer les profondeurs de cet amour inconditionnel. C'est un amour qui guérit, restaure et donne un nouveau but. Ouvrez votre cœur à la possibilité d'être pleinement connu et pleinement aimé, tel que vous êtes. Laissez cette vérité transformer votre vie de l'intérieur.`
  },
  {
    slug: 'dieu-largent-et-toi',
    title: "Dieu, l'argent et toi",
    icon: Wallet,
    summary: "Explorez les principes bibliques sur la gestion de l'argent et la générosité.",
    content: `Cherchez-vous un nouveau départ ? Une chance de laisser le passé derrière vous et d'entrer dans un avenir plus lumineux ? La bonne nouvelle est qu'un nouveau départ n'est pas seulement un vœu pieux ; c'est une promesse accessible à tous, peu importe votre passé.

La Bible parle de cette transformation dans 2 Corinthiens 5:17 : "Si quelqu'un est en Christ, il est une nouvelle création. Les choses anciennes sont passées ; voici, toutes choses sont devenues nouvelles." Il ne s'agit pas de s'efforcer d'être une meilleure personne, mais d'être renouvelé de l'intérieur.

Ce nouveau départ offre le pardon pour les erreurs passées, la force pour les défis d'aujourd'hui et un espoir sûr pour l'avenir. C'est une invitation à une relation avec Celui qui vous a créé et qui a un plan pour votre vie. Saisissez l'opportunité de ce renouveau et voyez comment votre vie peut être changée pour toujours.`
  },
  {
    slug: 'tu-nes-pas-seul',
    title: "Tu n'es pas seul",
    icon: Users,
    summary: "Peu importe ce que vous traversez, découvrez que vous n'êtes jamais vraiment seul.",
    content: `La vie peut parfois ressembler à une navigation dans l'obscurité, pleine d'incertitude et de confusion. Dans ces moments, nous aspirons à une lumière pour guider notre chemin, pour apporter la clarté et offrir l'espoir. Il y a une lumière qui brille dans les ténèbres, et les ténèbres ne l'ont point reçue.

Jésus a déclaré dans Jean 8:12 : "Je suis la lumière du monde. Celui qui me suit ne marchera pas dans les ténèbres, mais il aura la lumière de la vie." Ce n'est pas seulement une métaphore poétique ; c'est une vérité profonde. Il offre une direction pour nos décisions, la paix pour nos angoisses et une perspective éternelle qui change tout.

Suivre cette lumière signifie se détourner des ombres de la peur, du doute et du péché, et entrer dans l'éclat de Sa vérité et de Son amour. Laissez la Lumière du Monde illuminer votre cœur et votre esprit, vous guidant vers une vie de but et de paix.`
  },
  {
    slug: 'bienvenue-dans-le-royaume',
    title: 'Bienvenue dans le royaume',
    icon: BookOpenCheck,
    summary: 'Comprenez ce que signifie entrer dans le Royaume de Dieu et commencer une nouvelle vie.',
    content: `Qu'est-ce que l'"Évangile" ? Le mot lui-même signifie "bonne nouvelle". C'est le message central du christianisme, une histoire d'espoir, de rédemption et de relation qui a transformé d'innombrables vies à travers l'histoire. C'est un message pour vous, là où vous êtes.

La bonne nouvelle commence par une vérité simple : Dieu vous aime et vous a créé pour une relation avec Lui. Cependant, notre péché - notre choix de suivre notre propre voie - nous a séparés de Dieu. La conséquence du péché est la mort spirituelle. Mais l'histoire ne s'arrête pas là.

À cause de son grand amour, Dieu a envoyé son Fils, Jésus-Christ, pour vivre une vie parfaite et mourir sur la croix à notre place. Il a pris la punition pour notre péché. Trois jours plus tard, il est ressuscité des morts, prouvant sa victoire sur le péché et la mort.

Romains 10:9 dit : "Si tu confesses de ta bouche le Seigneur Jésus, et si tu crois dans ton cœur que Dieu l'a ressuscité des morts, tu seras sauvé." En acceptant ce don du salut, vous pouvez obtenir le pardon de vos péchés et commencer une nouvelle vie éternelle en relation avec Dieu. C'est la bonne nouvelle.`
  }
];
