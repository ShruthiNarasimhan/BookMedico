export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  available: boolean;
  experience: string;
  about: string;
  fee: number;
  education: string;
  rating: number;
  patients: number;
}

export const specialties = [
  { id: 'general', name: 'General Physician', icon: '🩺' },
  { id: 'gynecologist', name: 'Gynecologist', icon: '👶' },
  { id: 'dermatologist', name: 'Dermatologist', icon: '✨' },
  { id: 'pediatrician', name: 'Pediatrician', icon: '👧' },
  { id: 'neurologist', name: 'Neurologist', icon: '🧠' },
  { id: 'gastroenterologist', name: 'Gastroenterologist', icon: '🏥' },
];

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Mitchell',
    specialty: 'General Physician',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
    available: true,
    experience: '12 years',
    about: 'Dr. Sarah Mitchell is a highly experienced general physician dedicated to providing comprehensive primary care. She specializes in preventive medicine and chronic disease management.',
    fee: 50,
    education: 'MD - Harvard Medical School',
    rating: 4.9,
    patients: 1500,
  },
  {
    id: '2',
    name: 'Dr. Emily Chen',
    specialty: 'Gynecologist',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face',
    available: true,
    experience: '8 years',
    about: 'Dr. Emily Chen is a board-certified gynecologist with expertise in women\'s reproductive health, prenatal care, and minimally invasive surgical procedures.',
    fee: 75,
    education: 'MD - Johns Hopkins University',
    rating: 4.8,
    patients: 1200,
  },
  {
    id: '3',
    name: 'Dr. Michael Roberts',
    specialty: 'Dermatologist',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    available: true,
    experience: '15 years',
    about: 'Dr. Michael Roberts is a leading dermatologist specializing in medical, surgical, and cosmetic dermatology. He has extensive experience in treating complex skin conditions.',
    fee: 80,
    education: 'MD - Stanford University',
    rating: 4.9,
    patients: 2000,
  },
  {
    id: '4',
    name: 'Dr. Jessica Williams',
    specialty: 'Pediatrician',
    image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&h=400&fit=crop&crop=face',
    available: false,
    experience: '10 years',
    about: 'Dr. Jessica Williams is a compassionate pediatrician who provides exceptional care for children from infancy through adolescence. She focuses on developmental milestones and preventive care.',
    fee: 60,
    education: 'MD - Yale School of Medicine',
    rating: 4.7,
    patients: 1800,
  },
  {
    id: '5',
    name: 'Dr. David Thompson',
    specialty: 'Neurologist',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face',
    available: true,
    experience: '18 years',
    about: 'Dr. David Thompson is a distinguished neurologist with expertise in treating disorders of the brain, spinal cord, and nervous system. He specializes in headache management and stroke prevention.',
    fee: 100,
    education: 'MD - Columbia University',
    rating: 4.9,
    patients: 1300,
  },
  {
    id: '6',
    name: 'Dr. Amanda Foster',
    specialty: 'Gastroenterologist',
    image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&h=400&fit=crop&crop=face',
    available: true,
    experience: '14 years',
    about: 'Dr. Amanda Foster is a gastroenterologist specializing in digestive system disorders. She has expertise in endoscopic procedures and inflammatory bowel disease management.',
    fee: 90,
    education: 'MD - University of Pennsylvania',
    rating: 4.8,
    patients: 1100,
  },
  {
    id: '7',
    name: 'Dr. Robert Kim',
    specialty: 'General Physician',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face',
    available: true,
    experience: '9 years',
    about: 'Dr. Robert Kim provides comprehensive primary care with a focus on lifestyle medicine and disease prevention. He believes in a holistic approach to patient wellness.',
    fee: 55,
    education: 'MD - UCLA Medical School',
    rating: 4.7,
    patients: 900,
  },
  {
    id: '8',
    name: 'Dr. Lisa Martinez',
    specialty: 'Dermatologist',
    image: 'https://images.unsplash.com/photo-1643297654416-05795d62e39c?w=400&h=400&fit=crop&crop=face',
    available: true,
    experience: '11 years',
    about: 'Dr. Lisa Martinez specializes in cosmetic dermatology and skin cancer treatment. She is known for her expertise in laser treatments and anti-aging procedures.',
    fee: 85,
    education: 'MD - Duke University',
    rating: 4.8,
    patients: 1400,
  },
];
