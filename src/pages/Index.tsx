import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import SpecialtyFilter from '@/components/SpecialtyFilter';
import DoctorCard from '@/components/DoctorCard';
import DoctorModal from '@/components/DoctorModal';
import { Button } from '@/components/ui/button';
import { doctors, Doctor } from '@/data/doctors';
import { ArrowRight } from 'lucide-react';

const Index = () => {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const filteredDoctors = selectedSpecialty
    ? doctors.filter((doc) => doc.specialty === selectedSpecialty)
    : doctors;

  const displayedDoctors = filteredDoctors.slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-16">
        <HeroSection />
        
        <SpecialtyFilter
          selectedSpecialty={selectedSpecialty}
          onSelectSpecialty={setSelectedSpecialty}
        />

        {/* Top Doctors Section */}
        <section className="py-16" id="doctors">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Top Doctors to Book
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Simply browse through our extensive list of trusted doctors
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedDoctors.map((doctor, index) => (
                <div
                  key={doctor.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <DoctorCard
                    doctor={doctor}
                    onClick={() => setSelectedDoctor(doctor)}
                  />
                </div>
              ))}
            </div>

            {filteredDoctors.length > 6 && (
              <div className="text-center mt-10">
                <Link to="/doctors">
                  <Button variant="outline" className="group">
                    View All Doctors
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Take Control of Your Health?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Join thousands of satisfied patients who have found their perfect doctor through BOOKMEDICO
            </p>
            <Link to="/doctors">
              <Button variant="hero">
                Get Started Today
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      <DoctorModal
        doctor={selectedDoctor}
        isOpen={!!selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
      />
    </div>
  );
};

export default Index;
