'use client';

import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Download, Share2 } from 'lucide-react';

interface TractActionsProps {
  title: string;
  content: string;
}

export default function TractActions({ title, content }: TractActionsProps) {
  const { toast } = useToast();

  const handleDownload = () => {
    try {
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${title.toLowerCase().replace(/[\s']+/g, '-')}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({
        title: "Téléchargement commencé",
        description: `"${title}" est en cours de téléchargement.`,
      });
    } catch (error) {
      console.error("Le téléchargement a échoué:", error);
      toast({
        variant: "destructive",
        title: "Échec du téléchargement",
        description: "Impossible de préparer le traité pour le téléchargement.",
      });
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: `Zone C: ${title}`,
      text: `Lisez ce message encourageant du Centre Spirituel Zone C: "${title}"`,
      url: window.location.href,
    };
    if (navigator.share && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        console.error('Erreur de partage:', error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Lien copié !",
          description: "Un lien vers ce traité a été copié dans votre presse-papiers.",
        });
      } catch (error) {
        console.error("La copie a échoué:", error);
        toast({
          variant: "destructive",
          title: "Échec de la copie",
          description: "Impossible de copier le lien dans votre presse-papiers.",
        });
      }
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t mt-6">
      <Button onClick={handleDownload} className="bg-accent hover:bg-accent/90 text-accent-foreground">
        <Download className="mr-2 h-4 w-4" />
        Télécharger le traité
      </Button>
      <Button variant="outline" onClick={handleShare}>
        <Share2 className="mr-2 h-4 w-4" />
        Partager
      </Button>
    </div>
  );
}
