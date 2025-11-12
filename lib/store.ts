import { create } from 'zustand';
import { Car } from '@/types/car';

interface CarStore {
  cars: Car[];
  addCar: (car: Car) => void;
  getCarById: (id: string) => Car | undefined;
  getFeaturedCars: () => Car[];
}

// Data mobil sport dummy
const initialCars: Car[] = [
  {
    id: '1',
    name: 'Phantom Velocity',
    brand: 'Apex Motors',
    price: 2500000000,
    year: 2024,
    images: [
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=800&auto=format&fit=crop',
    ],
    description: 'Mobil hypercar dengan desain futuristik dan performa luar biasa. Dilengkapi dengan teknologi terdepan dan material premium.',
    specs: {
      engine: 'V12 Twin-Turbo',
      power: '1200 HP',
      topSpeed: '380 km/h',
      acceleration: '0-100 km/h dalam 2.3 detik',
      transmission: '8-Speed Dual Clutch',
      fuelType: 'Hybrid',
      drivetrain: 'AWD',
      seats: 2,
    },
    category: 'hypercar',
    featured: true,
  },
  {
    id: '2',
    name: 'Thunder Strike',
    brand: 'Velocity Works',
    price: 1800000000,
    year: 2024,
    images: [
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&auto=format&fit=crop',
    ],
    description: 'Supercar dengan kombinasi sempurna antara kecepatan, handling, dan kenyamanan. Ideal untuk track day maupun daily driving.',
    specs: {
      engine: 'V8 Biturbo',
      power: '750 HP',
      topSpeed: '330 km/h',
      acceleration: '0-100 km/h dalam 2.8 detik',
      transmission: '7-Speed DCT',
      fuelType: 'Petrol',
      drivetrain: 'RWD',
      seats: 2,
    },
    category: 'supercar',
    featured: true,
  },
  {
    id: '3',
    name: 'Eclipse RS',
    brand: 'Nova Automotive',
    price: 1200000000,
    year: 2023,
    images: [
      'https://images.unsplash.com/photo-1617531653520-bd466ee81d99?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop',
    ],
    description: 'Sports car dengan desain aerodinamis dan teknologi hybrid yang efisien namun tetap bertenaga.',
    specs: {
      engine: 'V6 Turbo Hybrid',
      power: '550 HP',
      topSpeed: '300 km/h',
      acceleration: '0-100 km/h dalam 3.5 detik',
      transmission: '6-Speed Manual',
      fuelType: 'Hybrid',
      drivetrain: 'RWD',
      seats: 2,
    },
    category: 'sports',
    featured: false,
  },
  {
    id: '4',
    name: 'Midnight Phantom',
    brand: 'Elite Motors',
    price: 3200000000,
    year: 2024,
    images: [
      'https://images.unsplash.com/photo-1603386329225-868f9b1ee6b9?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&auto=format&fit=crop',
    ],
    description: 'Luxury hypercar dengan interior mewah dan performa ekstrim. Limited edition hanya 100 unit di dunia.',
    specs: {
      engine: 'W16 Quad-Turbo',
      power: '1500 HP',
      topSpeed: '420 km/h',
      acceleration: '0-100 km/h dalam 2.0 detik',
      transmission: '7-Speed DCT',
      fuelType: 'Petrol',
      drivetrain: 'AWD',
      seats: 2,
    },
    category: 'hypercar',
    featured: true,
  },
  {
    id: '5',
    name: 'Apex GT',
    brand: 'Velocity Works',
    price: 950000000,
    year: 2023,
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&auto=format&fit=crop',
    ],
    description: 'Grand tourer dengan kenyamanan luar biasa untuk perjalanan jarak jauh tanpa mengorbankan performa.',
    specs: {
      engine: 'V8 Naturally Aspirated',
      power: '480 HP',
      topSpeed: '285 km/h',
      acceleration: '0-100 km/h dalam 4.2 detik',
      transmission: '8-Speed Automatic',
      fuelType: 'Petrol',
      drivetrain: 'RWD',
      seats: 4,
    },
    category: 'luxury',
    featured: false,
  },
  {
    id: '6',
    name: 'Storm Chaser',
    brand: 'Apex Motors',
    price: 1450000000,
    year: 2024,
    images: [
      'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1610768764270-790fbec18178?w=800&auto=format&fit=crop',
    ],
    description: 'Supercar elektrifikasi dengan teknologi battery swap dan fast charging. Ramah lingkungan tanpa kompromi performa.',
    specs: {
      engine: 'Tri-Motor Electric',
      power: '920 HP',
      topSpeed: '320 km/h',
      acceleration: '0-100 km/h dalam 2.6 detik',
      transmission: 'Single-Speed Direct',
      fuelType: 'Electric',
      drivetrain: 'AWD',
      seats: 2,
    },
    category: 'supercar',
    featured: true,
  },
];

export const useCarStore = create<CarStore>((set, get) => ({
  cars: initialCars,
  addCar: (car) => set((state) => ({ cars: [...state.cars, car] })),
  getCarById: (id) => get().cars.find((car) => car.id === id),
  getFeaturedCars: () => get().cars.filter((car) => car.featured),
}));
