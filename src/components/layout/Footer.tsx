import { QrCode, Mail, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-16">
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-bold text-lg mb-2">Contactez-nous</h3>
            <a href="mailto:contact@lazone-c.com" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="w-4 h-4" />
              <span>contact@lazone-c.com</span>
            </a>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-bold text-lg mb-2">Suivez-nous</h3>
            <a href="https://www.lazone-c.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Globe className="w-4 h-4" />
              <span>www.lazone-c.com</span>
            </a>
          </div>
          <div className="flex flex-col items-center md:items-start">
             <h3 className="font-bold text-lg mb-2">Scannez-moi</h3>
            <div className="w-24 h-24 bg-white p-1 rounded-md flex items-center justify-center">
              <QrCode className="w-20 h-20 text-secondary" />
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
