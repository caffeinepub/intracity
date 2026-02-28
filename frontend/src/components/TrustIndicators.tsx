import { Shield, Clock, Users, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const indicators = [
  {
    icon: Shield,
    title: 'Safety Certified',
    value: 'ISO 9001:2015',
    description: 'Certified safe travel',
  },
  {
    icon: Clock,
    title: 'Years of Service',
    value: '15+ Years',
    description: 'Trusted since 2011',
  },
  {
    icon: Users,
    title: 'Happy Passengers',
    value: '2M+',
    description: 'Served with care',
  },
  {
    icon: Star,
    title: 'Customer Rating',
    value: '4.8/5',
    description: 'Excellent reviews',
  },
];

export default function TrustIndicators() {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {indicators.map((indicator, index) => {
            const Icon = indicator.icon;
            return (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-primary mb-1">
                    {indicator.value}
                  </h3>
                  <p className="font-semibold text-foreground mb-1">{indicator.title}</p>
                  <p className="text-sm text-muted-foreground">{indicator.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
