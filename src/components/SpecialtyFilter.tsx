import { specialties } from '@/data/doctors';

interface SpecialtyFilterProps {
  selectedSpecialty: string | null;
  onSelectSpecialty: (specialty: string | null) => void;
}

const SpecialtyFilter = ({ selectedSpecialty, onSelectSpecialty }: SpecialtyFilterProps) => {
  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-foreground mb-3">Find by Speciality</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse through our extensive list of trusted doctors and schedule your appointment hassle-free
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {specialties.map((specialty) => (
            <button
              key={specialty.id}
              onClick={() =>
                onSelectSpecialty(
                  selectedSpecialty === specialty.name ? null : specialty.name
                )
              }
              className={`group flex flex-col items-center gap-3 transition-all duration-300 ${
                selectedSpecialty === specialty.name
                  ? 'scale-105'
                  : 'hover:scale-105'
              }`}
            >
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl transition-all duration-300 shadow-card ${
                  selectedSpecialty === specialty.name
                    ? 'bg-primary shadow-button'
                    : 'bg-accent group-hover:bg-primary/20'
                }`}
              >
                {specialty.icon}
              </div>
              <span
                className={`text-sm font-medium text-center max-w-[100px] transition-colors ${
                  selectedSpecialty === specialty.name
                    ? 'text-primary'
                    : 'text-foreground group-hover:text-primary'
                }`}
              >
                {specialty.name}
              </span>
            </button>
          ))}
        </div>

        {selectedSpecialty && (
          <div className="text-center mt-8">
            <button
              onClick={() => onSelectSpecialty(null)}
              className="text-sm text-muted-foreground hover:text-primary transition-colors underline"
            >
              Clear filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default SpecialtyFilter;
