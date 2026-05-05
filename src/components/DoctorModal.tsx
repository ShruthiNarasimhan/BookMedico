import { useState } from 'react';
import { Doctor } from '@/data/doctors';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Clock, GraduationCap, Users, DollarSign, X } from 'lucide-react';

interface DoctorModalProps {
  doctor: Doctor | null;
  isOpen: boolean;
  onClose: () => void;
}

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
];

const DoctorModal = ({ doctor, isOpen, onClose }: DoctorModalProps) => {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  if (!doctor) return null;

  const handleBooking = () => {
    if (!selectedSlot) {
      toast.error('Please select a time slot');
      return;
    }
    toast.success(
      `Appointment booked with ${doctor.name} at ${selectedSlot}!`,
      {
        description: 'You will receive a confirmation email shortly.',
      }
    );
    setSelectedSlot(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="sr-only">Doctor Details</DialogTitle>
        </DialogHeader>
        
        <div className="flex flex-col md:flex-row gap-6">
          {/* Doctor Image & Basic Info */}
          <div className="md:w-1/3">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-full h-48 md:h-64 object-cover rounded-xl"
            />
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{doctor.experience} experience</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <GraduationCap className="w-4 h-4" />
                <span>{doctor.education}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="w-4 h-4" />
                <span>{doctor.patients}+ patients</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-primary font-medium">
                <DollarSign className="w-4 h-4" />
                <span>${doctor.fee} consultation fee</span>
              </div>
            </div>
          </div>

          {/* Doctor Details & Booking */}
          <div className="md:w-2/3">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">{doctor.name}</h2>
                <p className="text-primary font-medium">{doctor.specialty}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-sm font-medium">★ {doctor.rating}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      doctor.available
                        ? 'bg-success/20 text-success'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {doctor.available ? 'Available' : 'Unavailable'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <h3 className="font-semibold text-foreground mb-2">About</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {doctor.about}
              </p>
            </div>

            {doctor.available && (
              <div className="mt-6">
                <h3 className="font-semibold text-foreground mb-3">Available Time Slots</h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2 px-3 text-sm rounded-lg border transition-all ${
                        selectedSlot === slot
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border hover:border-primary/50 hover:bg-accent'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <Button
                variant="hero"
                className="flex-1"
                disabled={!doctor.available}
                onClick={handleBooking}
              >
                {doctor.available ? 'Book Appointment' : 'Not Available'}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DoctorModal;
