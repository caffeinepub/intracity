import { useState } from 'react';
import { Calendar, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import CTAButton from './CTAButton';

export default function HeroSection() {
  const [origin, setOrigin] = useState<string>('');
  const [destination, setDestination] = useState<string>('');
  const [date, setDate] = useState<Date>();
  const [passengers, setPassengers] = useState<string>('1');

  const handleSearch = () => {
    if (!origin || !destination || !date) {
      alert('Please fill in all fields');
      return;
    }
    // In a real app, this would navigate to search results
    console.log({ origin, destination, date, passengers });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-bus.dim_1920x1080.png"
          alt="Modern bus"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/85 to-accent/90" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4 md:mb-6 leading-tight">
            Mumbai ⇄ Pune
            <span className="block text-3xl md:text-5xl lg:text-6xl mt-2">Travel in Comfort</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Book your intercity bus tickets instantly. Safe, comfortable, and affordable travel between Mumbai and Pune.
          </p>
        </div>

        {/* Booking Form */}
        <div className="max-w-5xl mx-auto bg-card rounded-2xl shadow-2xl p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            {/* Origin */}
            <div className="lg:col-span-1">
              <label className="block text-sm font-medium mb-2 text-foreground">From</label>
              <Select value={origin} onValueChange={setOrigin}>
                <SelectTrigger className="w-full h-12">
                  <SelectValue placeholder="Select origin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mumbai">Mumbai</SelectItem>
                  <SelectItem value="pune">Pune</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Destination */}
            <div className="lg:col-span-1">
              <label className="block text-sm font-medium mb-2 text-foreground">To</label>
              <Select value={destination} onValueChange={setDestination}>
                <SelectTrigger className="w-full h-12">
                  <SelectValue placeholder="Select destination" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pune">Pune</SelectItem>
                  <SelectItem value="mumbai">Mumbai</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date */}
            <div className="lg:col-span-1">
              <label className="block text-sm font-medium mb-2 text-foreground">Travel Date</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full h-12 justify-start text-left font-normal"
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    {date ? format(date, 'PPP') : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Passengers */}
            <div className="lg:col-span-1">
              <label className="block text-sm font-medium mb-2 text-foreground">Passengers</label>
              <Select value={passengers} onValueChange={setPassengers}>
                <SelectTrigger className="w-full h-12">
                  <SelectValue placeholder="Select passengers" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <SelectItem key={num} value={num.toString()}>
                      <div className="flex items-center">
                        <Users className="mr-2 h-4 w-4" />
                        {num} {num === 1 ? 'Passenger' : 'Passengers'}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Search Button */}
            <div className="lg:col-span-1 flex items-end">
              <Button
                onClick={handleSearch}
                className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base"
                size="lg"
              >
                Search Buses
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 border-t border-border">
            <CTAButton variant="primary" onClick={handleSearch}>
              Book Now - Get Best Prices
            </CTAButton>
            <CTAButton variant="whatsapp">
              Quick Booking via WhatsApp
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
