import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Calendar, Clock, User, X } from 'lucide-react';
import { doctors } from '@/data/doctors';

const Appointments = () => {
  const mockAppointments = [
    {
      id: '1',
      doctor: doctors[0],
      date: '2024-01-15',
      time: '10:00 AM',
      status: 'Upcoming',
    },
    {
      id: '2',
      doctor: doctors[2],
      date: '2024-01-20',
      time: '02:30 PM',
      status: 'Upcoming',
    },
    {
      id: '3',
      doctor: doctors[4],
      date: '2024-01-10',
      time: '11:00 AM',
      status: 'Completed',
    },
  ];

  const handleCancel = (id: string) => {
    toast.success('Appointment cancelled successfully!');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Upcoming':
        return 'bg-primary/20 text-primary';
      case 'Completed':
        return 'bg-success/20 text-success';
      case 'Cancelled':
        return 'bg-destructive/20 text-destructive';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">My Appointments</h1>
            <p className="text-muted-foreground">View and manage your scheduled appointments</p>
          </div>

          {mockAppointments.length === 0 ? (
            <div className="bg-card rounded-2xl border border-border p-12 text-center">
              <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-foreground mb-2">No Appointments Yet</h2>
              <p className="text-muted-foreground mb-6">
                You haven't booked any appointments. Start by finding a doctor!
              </p>
              <Button variant="hero">Find Doctors</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {mockAppointments.map((appointment, index) => (
                <div
                  key={appointment.id}
                  className="bg-card rounded-xl border border-border p-6 shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col sm:flex-row gap-6">
                    {/* Doctor Info */}
                    <div className="flex items-center gap-4 flex-1">
                      <img
                        src={appointment.doctor.image}
                        alt={appointment.doctor.name}
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-foreground">{appointment.doctor.name}</h3>
                        <p className="text-sm text-muted-foreground">{appointment.doctor.specialty}</p>
                        <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                          {appointment.status}
                        </span>
                      </div>
                    </div>

                    {/* Appointment Details */}
                    <div className="flex flex-col sm:items-end gap-2">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{appointment.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{appointment.time}</span>
                      </div>
                      {appointment.status === 'Upcoming' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2 text-destructive hover:text-destructive border-destructive/30 hover:border-destructive"
                          onClick={() => handleCancel(appointment.id)}
                        >
                          <X className="w-4 h-4 mr-1" />
                          Cancel
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Appointments;
