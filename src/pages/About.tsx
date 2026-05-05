import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { CheckCircle, Users, Clock, Award, ArrowRight } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, value: '100+', label: 'Trusted Doctors' },
    { icon: Clock, value: '24/7', label: 'Support Available' },
    { icon: Award, value: '1000+', label: 'Appointments Booked' },
  ];

  const values = [
    {
      title: 'Patient-First Approach',
      description: 'We prioritize your health and convenience above everything else.',
    },
    {
      title: 'Trusted Network',
      description: 'All our doctors are verified professionals with proven expertise.',
    },
    {
      title: 'Easy Accessibility',
      description: 'Book appointments anytime, anywhere with our simple interface.',
    },
    {
      title: 'Secure & Private',
      description: 'Your health information is protected with industry-standard security.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="container mx-auto px-4 mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                About <span className="text-primary">BOOKMEDICO</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                BOOKMEDICO is a modern healthcare platform designed to simplify the way 
                you connect with trusted doctors. We believe that accessing quality 
                healthcare should be simple, quick, and hassle-free.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Our mission is to bridge the gap between patients and healthcare 
                providers by offering a seamless appointment booking experience. 
                Whether you need a general checkup or specialist consultation, 
                we've got you covered.
              </p>
              <Link to="/doctors">
                <Button variant="hero" className="group">
                  Explore Our Doctors
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>

            <div className="relative animate-fade-in">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/5 rounded-3xl blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=500&fit=crop"
                alt="Medical team"
                className="relative rounded-3xl shadow-2xl object-cover w-full h-[400px]"
              />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-card py-16 border-y border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-4xl font-bold text-foreground mb-2">{stat.value}</p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything we do is guided by our commitment to providing the best 
              healthcare experience for our patients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="p-6 bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-success/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4">
          <div className="gradient-hero rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Join thousands of patients who trust BOOKMEDICO for their healthcare needs
            </p>
            <Link to="/doctors">
              <Button variant="hero">
                Book Your First Appointment
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
