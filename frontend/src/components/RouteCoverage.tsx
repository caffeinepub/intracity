import { MapPin, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const mumbaiPickups = [
  'Borivali (East & West)',
  'Andheri (East & West)',
  'Bandra',
  'Dadar',
  'Kurla',
  'Thane',
  'Vashi',
  'Panvel',
];

const puneDrops = [
  'Wakad',
  'Hinjewadi',
  'Aundh',
  'Shivajinagar',
  'Kothrud',
  'Deccan',
  'Swargate',
  'Hadapsar',
];

export default function RouteCoverage() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Our Route Coverage
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Convenient pickup and drop points across Mumbai and Pune for your hassle-free journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Mumbai Section */}
          <Card className="overflow-hidden shadow-xl">
            <div className="relative h-48 overflow-hidden">
              <img
                src="/assets/generated/mumbai-city.dim_800x600.png"
                alt="Mumbai"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
            </div>
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <MapPin className="mr-2 h-6 w-6 text-primary" />
                Mumbai Pickup Points
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-2 gap-3">
                {mumbaiPickups.map((location, index) => (
                  <li key={index} className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{location}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Pune Section */}
          <Card className="overflow-hidden shadow-xl">
            <div className="relative h-48 overflow-hidden">
              <img
                src="/assets/generated/pune-city.dim_800x600.png"
                alt="Pune"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
            </div>
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <MapPin className="mr-2 h-6 w-6 text-primary" />
                Pune Drop Points
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-2 gap-3">
                {puneDrops.map((location, index) => (
                  <li key={index} className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{location}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Bidirectional Indicator */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 bg-primary/10 px-8 py-4 rounded-full">
            <span className="text-xl font-bold text-primary">Mumbai</span>
            <div className="flex items-center gap-2">
              <ArrowRight className="h-6 w-6 text-accent" />
              <ArrowRight className="h-6 w-6 text-accent rotate-180" />
            </div>
            <span className="text-xl font-bold text-primary">Pune</span>
          </div>
          <p className="mt-4 text-muted-foreground">Daily services in both directions</p>
        </div>
      </div>
    </section>
  );
}
