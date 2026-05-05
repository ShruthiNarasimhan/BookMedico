import { Doctor } from '@/data/doctors';
import { Card } from '@/components/ui/card';

interface DoctorCardProps {
  doctor: Doctor;
  onClick: () => void;
}

const DoctorCard = ({ doctor, onClick }: DoctorCardProps) => {
  return (
    <Card
      onClick={onClick}
      className="group cursor-pointer overflow-hidden border-border bg-card hover:border-primary/30 transition-all duration-300 shadow-card hover:shadow-card-hover"
    >
      <div className="relative overflow-hidden">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3">
          <div
            className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${
              doctor.available
                ? 'bg-success/20 text-success'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                doctor.available ? 'bg-success animate-pulse' : 'bg-muted-foreground'
              }`}
            />
            {doctor.available ? 'Available' : 'Unavailable'}
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-foreground text-lg group-hover:text-primary transition-colors">
          {doctor.name}
        </h3>
        <p className="text-muted-foreground text-sm mt-1">{doctor.specialty}</p>
        <div className="flex items-center gap-2 mt-3">
          <span className="text-sm text-primary font-medium">★ {doctor.rating}</span>
          <span className="text-muted-foreground text-sm">• {doctor.experience} exp</span>
        </div>
      </div>
    </Card>
  );
};

export default DoctorCard;
