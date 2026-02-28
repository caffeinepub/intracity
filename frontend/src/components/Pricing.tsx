import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import CTAButton from './CTAButton';
import { IndianRupee, Percent } from 'lucide-react';

const pricingTiers = [
  {
    type: 'Non-AC Seater',
    price: '₹299',
    originalPrice: '₹399',
    discount: '25% OFF',
    features: ['Comfortable Seating', 'Well Ventilated', 'Clean & Safe'],
    popular: false,
  },
  {
    type: 'AC Seater',
    price: '₹499',
    originalPrice: '₹599',
    discount: '17% OFF',
    features: ['Push-back Seats', 'Air Conditioning', 'USB Charging', 'WiFi'],
    popular: true,
  },
  {
    type: 'AC Sleeper',
    price: '₹699',
    originalPrice: '₹799',
    discount: '13% OFF',
    features: ['Reclining Berths', 'Premium AC', 'Privacy Curtains', 'Blankets'],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Affordable Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Best prices guaranteed with special offers and discounts
          </p>
          <div className="inline-flex items-center gap-2 mt-4 bg-accent/10 px-6 py-3 rounded-full">
            <Percent className="h-5 w-5 text-accent" />
            <span className="font-semibold text-accent">Limited Time Offer - Book Now!</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <Card
              key={index}
              className={`overflow-hidden shadow-xl hover:shadow-2xl transition-all relative ${
                tier.popular ? 'border-2 border-accent scale-105' : ''
              }`}
            >
              {tier.popular && (
                <Badge className="absolute top-4 right-4 z-10 bg-accent text-accent-foreground">
                  Best Value
                </Badge>
              )}
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl mb-2">{tier.type}</CardTitle>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-sm text-muted-foreground line-through">
                    {tier.originalPrice}
                  </span>
                  <Badge variant="destructive" className="text-xs">
                    {tier.discount}
                  </Badge>
                </div>
                <div className="flex items-baseline justify-center mt-2">
                  <IndianRupee className="h-6 w-6 text-primary" />
                  <span className="text-5xl font-bold text-primary">
                    {tier.price.replace('₹', '')}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">per person</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-accent mr-3" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex flex-col gap-3">
                <CTAButton variant="primary" onClick={() => console.log('Book', tier.type)}>
                  Book Now
                </CTAButton>
                <CTAButton variant="whatsapp" context={tier.type}>
                  WhatsApp Booking
                </CTAButton>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
