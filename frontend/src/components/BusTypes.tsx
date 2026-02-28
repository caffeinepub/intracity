import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

const busTypes = [
  {
    name: 'AC Seater',
    image: '/assets/generated/bus-ac-seater.dim_600x400.png',
    features: ['Comfortable Push-back Seats', 'Air Conditioning', 'Reading Lights', 'USB Charging Ports', 'Spacious Legroom'],
    popular: true,
  },
  {
    name: 'AC Sleeper',
    image: '/assets/generated/bus-ac-sleeper.dim_600x400.png',
    features: ['Fully Reclining Berths', 'Premium AC', 'Privacy Curtains', 'Blankets & Pillows', 'Individual Reading Lights'],
    popular: false,
  },
  {
    name: 'Non-AC Seater',
    image: '/assets/generated/bus-nonac.dim_600x400.png',
    features: ['Comfortable Seating', 'Well Ventilated', 'Budget Friendly', 'Clean & Maintained', 'Reliable Service'],
    popular: false,
  },
];

export default function BusTypes() {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Choose Your Bus Type
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select from our range of comfortable buses designed for your travel needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {busTypes.map((bus, index) => (
            <Card key={index} className="overflow-hidden shadow-xl hover:shadow-2xl transition-shadow relative">
              {bus.popular && (
                <Badge className="absolute top-4 right-4 z-10 bg-accent text-accent-foreground">
                  Most Popular
                </Badge>
              )}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={bus.image}
                  alt={bus.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">{bus.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {bus.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="h-5 w-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
