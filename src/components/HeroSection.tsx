import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';

const HeroSection = () => {
  const features = [
    '100+ Trusted Doctors',
    'Easy Online Booking',
    '24/7 Support Available',
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-20 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
              Trusted Healthcare Platform
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Book Appointment With{' '}
              <span className="text-primary">Trusted Doctors</span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Simply browse through our extensive list of trusted doctors, 
              schedule your appointment hassle-free, and take the first step 
              towards better health today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link to="/doctors">
                <Button variant="hero" className="group">
                  Book Appointment
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap gap-4">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <CheckCircle className="w-5 h-5 text-success" />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative animate-fade-in hidden lg:block">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/5 rounded-3xl blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&h=700&fit=crop"
                alt="Doctor with patient"
                className="relative rounded-3xl shadow-2xl object-cover w-full h-[500px]"
              />
              
              {/* Floating Card */}
              <div className="absolute -left-8 bottom-20 bg-card p-4 rounded-2xl shadow-card-hover animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">1000+</p>
                    <p className="text-sm text-muted-foreground">Appointments Booked</p>
                  </div>
                </div>
              </div>

              {/* Another Floating Card */}
              <div className="absolute -right-4 top-20 bg-card p-4 rounded-2xl shadow-card-hover animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold">★</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">4.9/5</p>
                    <p className="text-sm text-muted-foreground">Patient Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
