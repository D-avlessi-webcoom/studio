import { type LucideIcon, BookOpenCheck, Sunrise, Lightbulb, Heart } from 'lucide-react';

export interface Tract {
  slug: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  content: string;
}

export const tracts: Tract[] = [
  {
    slug: 'unconditional-love',
    title: 'Unconditional Love',
    icon: Heart,
    summary: 'Experience the boundless and unconditional love that awaits you.',
    content: `In a world where love often comes with conditions, discover a love that is pure, unending, and freely given. This is a love that sees you for who you are and embraces you without reservation. It is a divine love, a promise of acceptance and grace.
    
John 3:16 says, "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life." This is the cornerstone of a love that transcends human understanding. It's not earned or deserved; it is a gift.
    
This tract invites you to explore the depths of this unconditional love. It's a love that heals, restores, and gives new purpose. Open your heart to the possibility of being fully known and fully loved, just as you are. Let this truth transform your life from the inside out.`
  },
  {
    slug: 'a-new-beginning',
    title: 'A New Beginning',
    icon: Sunrise,
    summary: 'Every sunrise brings a new opportunity. Discover your new beginning today.',
    content: `Are you searching for a fresh start? A chance to leave the past behind and step into a brighter future? The good news is that a new beginning is not just a hopeful wish; it is a promise available to everyone, no matter your past.

The Bible speaks of this transformation in 2 Corinthians 5:17: "Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!" This isn't about trying harder to be a better person; it's about being made new from the inside.

This new beginning offers forgiveness for past mistakes, strength for today's challenges, and a secure hope for the future. It's an invitation to a relationship with the One who created you and has a plan for your life. Embrace the opportunity for renewal and see how your life can be changed forever.`
  },
  {
    slug: 'the-light-of-the-world',
    title: 'The Light of the World',
    icon: Lightbulb,
    summary: 'Feeling lost in the darkness? Find the light that illuminates the path forward.',
    content: `Life can sometimes feel like navigating through darkness, full of uncertainty and confusion. In these moments, we long for a light to guide our way, to bring clarity, and to offer hope. There is a light that shines in the darkness, and the darkness cannot overcome it.

Jesus declared in John 8:12, "I am the light of the world. Whoever follows me will never walk in darkness, but will have the light of life." This is not just a poetic metaphor; it is a profound truth. He offers guidance for our decisions, peace for our anxieties, and an eternal perspective that changes everything.

Following this light means turning away from the shadows of fear, doubt, and sin, and stepping into the brilliance of His truth and love. Let the Light of the World illuminate your heart and mind, guiding you into a life of purpose and peace.`
  },
  {
    slug: 'the-good-news',
    title: 'The Good News',
    icon: BookOpenCheck,
    summary: 'Explore the simple, powerful message of the Gospel and what it means for you.',
    content: `What is the "Gospel"? The word itself means "good news." It's the central message of Christianity, a story of hope, redemption, and relationship that has transformed countless lives throughout history. It is a message for you, right where you are.

The good news starts with a simple truth: God loves you and created you for a relationship with Him. However, our sin—our choice to go our own way—has separated us from God. The consequence of sin is spiritual death. But the story doesn't end there.

Because of His great love, God sent His Son, Jesus Christ, to live a perfect life and die on the cross in our place. He took the punishment for our sin. Three days later, He rose from the dead, proving His victory over sin and death.

Romans 10:9 says, "If you declare with your mouth, 'Jesus is Lord,' and believe in your heart that God raised him from the dead, you will be saved." By accepting this gift of salvation, you can have your sins forgiven and begin a new, eternal life in relationship with God. This is the good news.`
  }
];
