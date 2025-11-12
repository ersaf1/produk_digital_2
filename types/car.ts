export interface Car {
  id: string;
  name: string;
  brand: string;
  price: number;
  year: number;
  images: string[];
  description: string;
  specs: {
    engine: string;
    power: string;
    topSpeed: string;
    acceleration: string;
    transmission: string;
    fuelType: string;
    drivetrain: string;
    seats: number;
  };
  category: 'supercar' | 'hypercar' | 'sports' | 'luxury';
  featured?: boolean;
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface SellCarForm {
  name: string;
  brand: string;
  price: number;
  year: number;
  description: string;
  engine: string;
  power: string;
  topSpeed: string;
  acceleration: string;
  transmission: string;
  fuelType: string;
  drivetrain: string;
  seats: number;
  category: 'supercar' | 'hypercar' | 'sports' | 'luxury';
  images: string[];
}
