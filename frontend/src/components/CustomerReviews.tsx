import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Priya Sharma',
    initials: 'PS',
    rating: 5,
    text: 'Excellent service! The bus was clean, comfortable, and arrived on time. The staff was very courteous. Highly recommend for Mumbai-Pune travel.',
    location: 'Mumbai',
  },
  {
    name: 'Rahul Deshmukh',
    initials: 'RD',
    rating: 5,
    text: 'Best bus service I have used. AC was perfect, seats were comfortable, and the driver was professional. WhatsApp booking made it super easy!',
    location: 'Pune',
  },
  {
    name: 'Anjali Patil',
    initials: 'AP',
    rating: 5,
    text: 'Safe and reliable service. I travel every week for work and Intracity is my go-to choice. Great value for money and always punctual.',
    location: 'Mumbai',
  },
  {
    name: 'Vikram Singh',
    initials: 'VS',
    rating: 4,
    text: 'Very good experience overall. The bus was well-maintained and the journey was smooth. WiFi worked great throughout the trip.',
    location: 'Pune',
  },
  {
    name: 'Sneha Kulkarni',
    initials: 'SK',
    rating: 5,
    text: 'Loved the sleeper coach! Very comfortable for night travel. The blankets and pillows provided were clean. Will definitely book again.',
    location: 'Mumbai',
  },
];

export default function CustomerReviews() {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied passengers who trust us for their intercity travel
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {reviews.map((review, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                      {review.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{review.name}</h4>
                    <p className="text-sm text-muted-foreground">{review.location}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? 'fill-accent text-accent'
                          : 'fill-muted text-muted'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-foreground leading-relaxed">{review.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
