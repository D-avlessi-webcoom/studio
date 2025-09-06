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
        title: "Download Started",
        description: `"${title}" is being downloaded.`,
      });
    } catch (error) {
      console.error("Download failed:", error);
      toast({
        variant: "destructive",
        title: "Download Failed",
        description: "Could not prepare the tract for download.",
      });
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: `Zone C: ${title}`,
      text: `Read this encouraging message from the Zone C Spiritual Hub: "${title}"`,
      url: window.location.href,
    };
    if (navigator.share && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Link Copied!",
          description: "A link to this tract has been copied to your clipboard.",
        });
      } catch (error) {
        console.error("Copying failed:", error);
        toast({
          variant: "destructive",
          title: "Copying Failed",
          description: "Could not copy the link to your clipboard.",
        });
      }
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t mt-6">
      <Button onClick={handleDownload} className="bg-accent hover:bg-accent/90 text-accent-foreground">
        <Download className="mr-2 h-4 w-4" />
        Download Tract
      </Button>
      <Button variant="outline" onClick={handleShare}>
        <Share2 className="mr-2 h-4 w-4" />
        Share
      </Button>
    </div>
  );
}
