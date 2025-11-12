'use client';

import { notFound, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Calendar, 
  Gauge, 
  Zap, 
  Settings, 
  Fuel, 
  Users,
  Check,
  MessageCircle
} from 'lucide-react';
import { useCarStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function CarDetailPage() {
  const params = useParams();
  const { getCarById } = useCarStore();
  const car = getCarById(params.id as string);

  if (!car) {
    notFound();
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const specs = [
    { icon: Gauge, label: 'Engine', value: car.specs.engine },
    { icon: Zap, label: 'Power', value: car.specs.power },
    { icon: Gauge, label: 'Top Speed', value: car.specs.topSpeed },
    { icon: Zap, label: '0-100 km/h', value: car.specs.acceleration },
    { icon: Settings, label: 'Transmission', value: car.specs.transmission },
    { icon: Fuel, label: 'Fuel Type', value: car.specs.fuelType },
    { icon: Settings, label: 'Drivetrain', value: car.specs.drivetrain },
    { icon: Users, label: 'Seats', value: car.specs.seats.toString() },
  ];

  const features = [
    'Carbon fiber body',
    'Active aerodynamics',
    'Premium sound system',
    'Advanced driver assistance',
    'Custom interior options',
    'Track mode',
    'Launch control',
    'Adaptive suspension',
  ];

  return (
    <div className="min-h-screen py-20">
      {/* Back Button */}
      <div className="container mx-auto px-4 mb-8">
        <Link href="/cars">
          <Button variant="ghost" className="group">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Kembali ke Koleksi
          </Button>
        </Link>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Carousel */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <Carousel className="w-full">
              <CarouselContent>
                {car.images.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                      <Image
                        src={image}
                        alt={`${car.name} - Image ${index + 1}`}
                        fill
                        className="object-cover"
                        priority={index === 0}
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-3 gap-2">
              {car.images.map((image, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="relative aspect-video rounded-md overflow-hidden cursor-pointer border-2 border-border hover:border-primary transition-colors"
                >
                  <Image
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 33vw, 16vw"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                  {car.category.toUpperCase()}
                </span>
                {car.featured && (
                  <span className="px-3 py-1 bg-accent/10 text-accent text-sm font-semibold rounded-full">
                    FEATURED
                  </span>
                )}
              </div>
              <p className="text-muted-foreground text-lg mb-2">{car.brand}</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{car.name}</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-5 h-5" />
                <span>Tahun {car.year}</span>
              </div>
            </div>

            {/* Price */}
            <Card className="border-2 border-primary/20 bg-primary/5">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-2">Harga</p>
                <p className="text-4xl font-bold text-primary mb-4">{formatPrice(car.price)}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button size="lg" className="flex-1">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Beli Sekarang
                  </Button>
                  <Button size="lg" variant="outline" className="flex-1">
                    Hubungi Penjual
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold mb-3">Deskripsi</h2>
              <p className="text-muted-foreground leading-relaxed">{car.description}</p>
            </div>

            {/* Specifications */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Spesifikasi</h2>
              <div className="grid grid-cols-2 gap-4">
                {specs.map((spec, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border"
                  >
                    <spec.icon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">{spec.label}</p>
                      <p className="font-semibold">{spec.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Fitur Unggulan</h2>
              <div className="grid grid-cols-2 gap-3">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-2"
                  >
                    <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-primary-foreground" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
