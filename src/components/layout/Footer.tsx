import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-16">
      <div className="container mx-auto py-12 px-4">
        <div className="flex justify-center text-center">
          <div className="flex flex-col items-center">
            <h3 className="font-bold text-lg mb-4">Contactez-nous</h3>
            <div className="flex flex-col gap-2">
              <a href="mailto:contact@lazone-c.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                <span>contact@lazone-c.com</span>
              </a>
              <a href="tel:+2290157572439" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                <span>+229 015 757 2439</span>
              </a>
            </div>
          </div>
        </div>
        <div className="text-center text-sm text-muted-foreground mt-12 border-t border-secondary-foreground/10 pt-8">
          &copy; {new Date().getFullYear()} Centre Spirituel Zone C. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
