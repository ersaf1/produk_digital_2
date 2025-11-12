'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import { CarCard } from '@/components/car-card';
import { useCarStore } from '@/lib/store';
import { Button } from '@/components/ui/button';

export default function CarsPage() {
  const { cars } = useCarStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'Semua' },
    { value: 'hypercar', label: 'Hypercar' },
    { value: 'supercar', label: 'Supercar' },
    { value: 'sports', label: 'Sports' },
    { value: 'luxury', label: 'Luxury' },
  ];

  const filteredCars = selectedCategory === 'all' 
    ? cars 
    : cars.filter(car => car.category === selectedCategory);

  return (
    <div className="min-h-screen py-20">
      {/* Header */}
      <section className="py-12 bg-gradient-to-b from-card/50 to-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Koleksi <span className="text-primary">Mobil Sport</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Jelajahi koleksi mobil sport premium kami. Dari supercar hingga hypercar, 
              temukan mobil impian Anda di sini.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row items-center justify-between gap-4"
          >
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <span className="text-muted-foreground">Filter berdasarkan kategori:</span>
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={selectedCategory === category.value ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category.value)}
                  className="transition-all"
                >
                  {category.label}
                </Button>
              ))}
            </div>

            <div className="text-muted-foreground">
              Menampilkan <span className="font-semibold text-foreground">{filteredCars.length}</span> mobil
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cars Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {filteredCars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCars.map((car, index) => (
                <CarCard key={car.id} car={car} index={index} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-20"
            >
              <p className="text-2xl text-muted-foreground">
                Tidak ada mobil dalam kategori ini.
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
