'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Car } from '@/types/car';

interface CarCardProps {
  car: Car;
  index?: number;
}

export function CarCard({ car, index = 0 }: CarCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="h-full"
    >
      <Card className="overflow-hidden h-full flex flex-col group border-border hover:border-primary/50 transition-all duration-300 bg-card/50 backdrop-blur">
        <div className="relative h-64 overflow-hidden">
          <Image
            src={car.images[0]}
            alt={car.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {/* Category Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="absolute top-4 left-4"
          >
            <span className="px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-semibold rounded-full backdrop-blur">
              {car.category.toUpperCase()}
            </span>
          </motion.div>

          {/* Featured Badge */}
          {car.featured && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute top-4 right-4"
            >
              <span className="px-3 py-1 bg-accent/90 text-accent-foreground text-xs font-semibold rounded-full backdrop-blur">
                FEATURED
              </span>
            </motion.div>
          )}

          {/* Year Badge */}
          <div className="absolute bottom-4 right-4">
            <span className="px-3 py-1 bg-secondary/90 text-secondary-foreground text-sm font-semibold rounded backdrop-blur">
              {car.year}
            </span>
          </div>
        </div>

        <CardContent className="flex-1 p-6">
          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">{car.brand}</p>
              <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                {car.name}
              </h3>
            </div>

            <p className="text-muted-foreground line-clamp-2 text-sm">
              {car.description}
            </p>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="text-sm">
                <p className="text-muted-foreground">Engine</p>
                <p className="font-semibold text-foreground">{car.specs.engine}</p>
              </div>
              <div className="text-sm">
                <p className="text-muted-foreground">Power</p>
                <p className="font-semibold text-foreground">{car.specs.power}</p>
              </div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0 flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Harga</p>
            <p className="text-2xl font-bold text-primary">{formatPrice(car.price)}</p>
          </div>
          <Link href={`/cars/${car.id}`}>
            <Button className="group/button">
              Detail
              <motion.div
                className="ml-2"
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
