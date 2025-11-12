'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCarStore } from '@/lib/store';

export default function SellPage() {
  const { addCar } = useCarStore();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    year: '',
    description: '',
    engine: '',
    power: '',
    topSpeed: '',
    acceleration: '',
    transmission: '',
    fuelType: '',
    drivetrain: '',
    seats: '',
    category: '' as 'supercar' | 'hypercar' | 'sports' | 'luxury' | '',
    imageUrls: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create new car object
    const newCar = {
      id: Date.now().toString(),
      name: formData.name,
      brand: formData.brand,
      price: parseFloat(formData.price),
      year: parseInt(formData.year),
      images: formData.imageUrls.split(',').map(url => url.trim()).filter(url => url),
      description: formData.description,
      specs: {
        engine: formData.engine,
        power: formData.power,
        topSpeed: formData.topSpeed,
        acceleration: formData.acceleration,
        transmission: formData.transmission,
        fuelType: formData.fuelType,
        drivetrain: formData.drivetrain,
        seats: parseInt(formData.seats),
      },
      category: formData.category as 'supercar' | 'hypercar' | 'sports' | 'luxury',
      featured: false,
    };

    addCar(newCar);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        brand: '',
        price: '',
        year: '',
        description: '',
        engine: '',
        power: '',
        topSpeed: '',
        acceleration: '',
        transmission: '',
        fuelType: '',
        drivetrain: '',
        seats: '',
        category: '',
        imageUrls: '',
      });
    }, 3000);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
          </motion.div>
          <h2 className="text-4xl font-bold mb-4">Terima Kasih!</h2>
          <p className="text-xl text-muted-foreground">
            Data mobil Anda telah berhasil disubmit. Tim kami akan segera menghubungi Anda.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      {/* Header */}
      <section className="py-12 bg-gradient-to-b from-card/50 to-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Jual <span className="text-primary">Mobil Sport</span> Anda
            </h1>
            <p className="text-xl text-muted-foreground">
              Isi formulir di bawah ini untuk mulai menjual mobil sport Anda. 
              Proses mudah, cepat, dan terpercaya.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Informasi Mobil</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Basic Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nama Mobil *</Label>
                      <Input
                        id="name"
                        placeholder="e.g., Phantom Velocity"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="brand">Brand *</Label>
                      <Input
                        id="brand"
                        placeholder="e.g., Apex Motors"
                        value={formData.brand}
                        onChange={(e) => handleChange('brand', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="price">Harga (IDR) *</Label>
                      <Input
                        id="price"
                        type="number"
                        placeholder="e.g., 2500000000"
                        value={formData.price}
                        onChange={(e) => handleChange('price', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="year">Tahun *</Label>
                      <Input
                        id="year"
                        type="number"
                        placeholder="e.g., 2024"
                        value={formData.year}
                        onChange={(e) => handleChange('year', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="category">Kategori *</Label>
                      <Select 
                        value={formData.category} 
                        onValueChange={(value) => handleChange('category', value)}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih kategori" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hypercar">Hypercar</SelectItem>
                          <SelectItem value="supercar">Supercar</SelectItem>
                          <SelectItem value="sports">Sports</SelectItem>
                          <SelectItem value="luxury">Luxury</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="description">Deskripsi *</Label>
                      <Textarea
                        id="description"
                        placeholder="Deskripsikan mobil Anda..."
                        value={formData.description}
                        onChange={(e) => handleChange('description', e.target.value)}
                        rows={4}
                        required
                      />
                    </div>
                  </div>

                  {/* Specifications */}
                  <div className="border-t pt-6">
                    <h3 className="text-xl font-semibold mb-4">Spesifikasi</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="engine">Engine *</Label>
                        <Input
                          id="engine"
                          placeholder="e.g., V12 Twin-Turbo"
                          value={formData.engine}
                          onChange={(e) => handleChange('engine', e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="power">Power *</Label>
                        <Input
                          id="power"
                          placeholder="e.g., 1200 HP"
                          value={formData.power}
                          onChange={(e) => handleChange('power', e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="topSpeed">Top Speed *</Label>
                        <Input
                          id="topSpeed"
                          placeholder="e.g., 380 km/h"
                          value={formData.topSpeed}
                          onChange={(e) => handleChange('topSpeed', e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="acceleration">0-100 km/h *</Label>
                        <Input
                          id="acceleration"
                          placeholder="e.g., 2.3 detik"
                          value={formData.acceleration}
                          onChange={(e) => handleChange('acceleration', e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="transmission">Transmission *</Label>
                        <Input
                          id="transmission"
                          placeholder="e.g., 8-Speed Dual Clutch"
                          value={formData.transmission}
                          onChange={(e) => handleChange('transmission', e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="fuelType">Fuel Type *</Label>
                        <Input
                          id="fuelType"
                          placeholder="e.g., Hybrid"
                          value={formData.fuelType}
                          onChange={(e) => handleChange('fuelType', e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="drivetrain">Drivetrain *</Label>
                        <Input
                          id="drivetrain"
                          placeholder="e.g., AWD"
                          value={formData.drivetrain}
                          onChange={(e) => handleChange('drivetrain', e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="seats">Seats *</Label>
                        <Input
                          id="seats"
                          type="number"
                          placeholder="e.g., 2"
                          value={formData.seats}
                          onChange={(e) => handleChange('seats', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Images */}
                  <div className="border-t pt-6">
                    <h3 className="text-xl font-semibold mb-4">Foto Mobil</h3>
                    <div className="space-y-2">
                      <Label htmlFor="imageUrls">URL Gambar (pisahkan dengan koma) *</Label>
                      <Textarea
                        id="imageUrls"
                        placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                        value={formData.imageUrls}
                        onChange={(e) => handleChange('imageUrls', e.target.value)}
                        rows={3}
                        required
                      />
                      <p className="text-sm text-muted-foreground">
                        Masukkan URL gambar mobil Anda. Pisahkan setiap URL dengan koma.
                      </p>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="pt-6"
                  >
                    <Button type="submit" size="lg" className="w-full">
                      <Upload className="w-5 h-5 mr-2" />
                      Submit Data Mobil
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
