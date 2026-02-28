import { Search, CheckCircle, CreditCard, Ticket } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Search',
    description: 'Enter your travel details and find available buses',
  },
  {
    icon: CheckCircle,
    title: 'Select',
    description: 'Choose your preferred bus type and seat',
  },
  {
    icon: CreditCard,
    title: 'Pay',
    description: 'Secure payment via UPI, card, or WhatsApp',
  },
  {
    icon: Ticket,
    title: 'Travel',
    description: 'Receive your e-ticket and enjoy your journey',
  },
];

export default function BookingSteps() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Easy Booking Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Book your bus ticket in just 4 simple steps
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Desktop Timeline */}
          <div className="hidden md:flex items-center justify-between relative">
            <div className="absolute top-12 left-0 right-0 h-1 bg-accent/20" />
            <div className="absolute top-12 left-0 h-1 bg-accent w-full" style={{ width: '100%' }} />
            
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex flex-col items-center relative z-10 flex-1">
                  <div className="w-24 h-24 rounded-full bg-accent flex items-center justify-center mb-4 shadow-lg">
                    <Icon className="h-12 w-12 text-accent-foreground" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {index + 1}. {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-[200px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Timeline */}
          <div className="md:hidden space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Icon className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      {index + 1}. {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
