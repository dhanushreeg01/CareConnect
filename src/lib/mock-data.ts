
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  location: string;
  availability: string[];
  rating: number;
  imageUrl: string;
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  type: string;
  imageUrl: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  type: 'Virtual' | 'In-person';
}

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Wilson',
    specialty: 'Cardiology',
    location: 'Central Heart Institute',
    availability: ['Mon', 'Wed', 'Fri'],
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/dr1/400/400',
  },
  {
    id: '2',
    name: 'Dr. James Miller',
    specialty: 'Pediatrics',
    location: 'City Children Hospital',
    availability: ['Tue', 'Thu', 'Sat'],
    rating: 4.8,
    imageUrl: 'https://picsum.photos/seed/dr2/400/400',
  },
  {
    id: '3',
    name: 'Dr. Elena Rodriguez',
    specialty: 'Dermatology',
    location: 'Skin Care Center',
    availability: ['Mon', 'Tue', 'Thu'],
    rating: 4.7,
    imageUrl: 'https://picsum.photos/seed/dr3/400/400',
  },
  {
    id: '4',
    name: 'Dr. David Chen',
    specialty: 'Neurology',
    location: 'Neurological Institute',
    availability: ['Wed', 'Fri'],
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/dr4/400/400',
  },
];

export const hospitals: Hospital[] = [
  {
    id: 'h1',
    name: 'Central Heart Institute',
    address: '123 Medical Way, City Center',
    type: 'Specialized',
    imageUrl: 'https://picsum.photos/seed/hosp1/800/400',
  },
  {
    id: 'h2',
    name: 'City Children Hospital',
    address: '456 Pediatric Dr, Uptown',
    type: 'General',
    imageUrl: 'https://picsum.photos/seed/hosp2/800/400',
  },
];

export const appointments: Appointment[] = [
  {
    id: 'a1',
    doctorId: '1',
    doctorName: 'Dr. Sarah Wilson',
    date: '2024-06-15',
    time: '10:00 AM',
    status: 'upcoming',
    type: 'Virtual',
  },
  {
    id: 'a2',
    doctorId: '3',
    doctorName: 'Dr. Elena Rodriguez',
    date: '2024-05-20',
    time: '02:30 PM',
    status: 'completed',
    type: 'Virtual',
  },
];
