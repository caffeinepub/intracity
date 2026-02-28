import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { generateWhatsAppLink } from '@/utils/whatsapp';

interface CTAButtonProps {
  variant?: 'primary' | 'whatsapp' | 'secondary';
  children: React.ReactNode;
  onClick?: () => void;
  context?: string;
}

export default function CTAButton({ variant = 'primary', children, onClick, context }: CTAButtonProps) {
  const handleClick = () => {
    if (variant === 'whatsapp') {
      window.open(generateWhatsAppLink(context), '_blank');
    } else if (onClick) {
      onClick();
    }
  };

  if (variant === 'whatsapp') {
    return (
      <Button
        onClick={handleClick}
        className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-semibold shadow-lg hover:shadow-xl transition-all"
        size="lg"
      >
        <MessageCircle className="mr-2 h-5 w-5" />
        {children}
      </Button>
    );
  }

  if (variant === 'secondary') {
    return (
      <Button
        onClick={handleClick}
        variant="outline"
        size="lg"
        className="font-semibold"
      >
        {children}
      </Button>
    );
  }

  return (
    <Button
      onClick={handleClick}
      className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-lg hover:shadow-xl transition-all"
      size="lg"
    >
      {children}
    </Button>
  );
}
