import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { doctors } from '@/data/doctors';
import {
  Users,
  Calendar,
  Settings,
  Plus,
  Edit,
  Trash2,
  LayoutDashboard,
} from 'lucide-react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'doctors' | 'appointments'>('dashboard');

  const mockAppointments = [
    { id: '1', patient: 'John Smith', doctor: 'Dr. Sarah Mitchell', date: '2024-01-15', time: '10:00 AM', status: 'Confirmed' },
    { id: '2', patient: 'Emily Davis', doctor: 'Dr. Michael Roberts', date: '2024-01-15', time: '11:30 AM', status: 'Pending' },
    { id: '3', patient: 'Robert Wilson', doctor: 'Dr. Emily Chen', date: '2024-01-16', time: '09:00 AM', status: 'Confirmed' },
    { id: '4', patient: 'Sarah Johnson', doctor: 'Dr. David Thompson', date: '2024-01-16', time: '02:00 PM', status: 'Cancelled' },
  ];

  const handleAction = (action: string) => {
    toast.info(`${action} functionality would be implemented in a full application.`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-success/20 text-success';
      case 'Pending':
        return 'bg-primary/20 text-primary';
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
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Admin Panel
            </h1>
            <p className="text-muted-foreground">
              Manage doctors, appointments, and system settings
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="bg-card rounded-xl border border-border p-4 sticky top-24">
                <nav className="space-y-2">
                  <button
                    onClick={() => setActiveTab('dashboard')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === 'dashboard'
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-accent text-muted-foreground'
                    }`}
                  >
                    <LayoutDashboard className="w-5 h-5" />
                    Dashboard
                  </button>
                  <button
                    onClick={() => setActiveTab('doctors')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === 'doctors'
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-accent text-muted-foreground'
                    }`}
                  >
                    <Users className="w-5 h-5" />
                    Doctors
                  </button>
                  <button
                    onClick={() => setActiveTab('appointments')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === 'appointments'
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-accent text-muted-foreground'
                    }`}
                  >
                    <Calendar className="w-5 h-5" />
                    Appointments
                  </button>
                  <button
                    onClick={() => handleAction('Settings')}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-accent text-muted-foreground transition-colors"
                  >
                    <Settings className="w-5 h-5" />
                    Settings
                  </button>
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Dashboard Tab */}
              {activeTab === 'dashboard' && (
                <div className="animate-fade-in">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-card p-6 rounded-xl border border-border shadow-card">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                          <Users className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-foreground">{doctors.length}</p>
                          <p className="text-muted-foreground text-sm">Total Doctors</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-card p-6 rounded-xl border border-border shadow-card">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-success" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-foreground">{mockAppointments.length}</p>
                          <p className="text-muted-foreground text-sm">Appointments</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-card p-6 rounded-xl border border-border shadow-card">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
                          <Users className="w-6 h-6 text-accent-foreground" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-foreground">156</p>
                          <p className="text-muted-foreground text-sm">Total Patients</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card p-6 rounded-xl border border-border">
                    <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
                    <p className="text-muted-foreground text-center py-8">
                      Activity feed would be displayed here in a full application.
                    </p>
                  </div>
                </div>
              )}

              {/* Doctors Tab */}
              {activeTab === 'doctors' && (
                <div className="animate-fade-in">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-foreground">Manage Doctors</h2>
                    <Button onClick={() => handleAction('Add Doctor')}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Doctor
                    </Button>
                  </div>

                  <div className="bg-card rounded-xl border border-border overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-muted/50">
                          <tr>
                            <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Doctor</th>
                            <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Specialty</th>
                            <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Status</th>
                            <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {doctors.map((doctor) => (
                            <tr key={doctor.id} className="hover:bg-muted/30 transition-colors">
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={doctor.image}
                                    alt={doctor.name}
                                    className="w-10 h-10 rounded-full object-cover"
                                  />
                                  <span className="font-medium text-foreground">{doctor.name}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-muted-foreground">{doctor.specialty}</td>
                              <td className="px-6 py-4">
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                                    doctor.available
                                      ? 'bg-success/20 text-success'
                                      : 'bg-muted text-muted-foreground'
                                  }`}
                                >
                                  {doctor.available ? 'Available' : 'Unavailable'}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleAction('Edit')}
                                  >
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleAction('Delete')}
                                    className="text-destructive hover:text-destructive"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Appointments Tab */}
              {activeTab === 'appointments' && (
                <div className="animate-fade-in">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-foreground">Manage Appointments</h2>
                  </div>

                  <div className="bg-card rounded-xl border border-border overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-muted/50">
                          <tr>
                            <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Patient</th>
                            <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Doctor</th>
                            <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Date</th>
                            <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Time</th>
                            <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Status</th>
                            <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {mockAppointments.map((appointment) => (
                            <tr key={appointment.id} className="hover:bg-muted/30 transition-colors">
                              <td className="px-6 py-4 font-medium text-foreground">{appointment.patient}</td>
                              <td className="px-6 py-4 text-muted-foreground">{appointment.doctor}</td>
                              <td className="px-6 py-4 text-muted-foreground">{appointment.date}</td>
                              <td className="px-6 py-4 text-muted-foreground">{appointment.time}</td>
                              <td className="px-6 py-4">
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}
                                >
                                  {appointment.status}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleAction('Edit Appointment')}
                                  >
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleAction('Cancel Appointment')}
                                    className="text-destructive hover:text-destructive"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Admin;
