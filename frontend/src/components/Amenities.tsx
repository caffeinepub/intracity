import { Wifi, Zap, Armchair, Wind, Tv, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const amenities = [
  {
    icon: Wifi,
    title: 'Free WiFi',
    description: 'Stay connected throughout your journey',
  },
  {
    icon: Zap,
    title: 'Charging Ports',
    description: 'USB and power outlets at every seat',
  },
  {
    icon: Armchair,
    title: 'Comfortable Seats',
    description: 'Ergonomic seats with extra legroom',
  },
  {
    icon: Wind,
    title: 'Climate Control',
    description: 'Optimal temperature for your comfort',
  },
  {
    icon: Tv,
    title: 'Entertainment',
    description: 'Movies and music for a pleasant ride',
  },
  {
    icon: ShieldCheck,
    title: 'Safety First',
    description: 'GPS tracking and trained drivers',
  },
];

export default function Amenities() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Premium Amenities
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Enjoy world-class facilities designed to make your journey comfortable and memorable
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon;
            return (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                    <Icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {amenity.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{amenity.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
