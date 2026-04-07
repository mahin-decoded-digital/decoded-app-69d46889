import React from 'react';
import { useAppStore } from '@/store/useAppStore';
import {Cloud, Shield, Code, Zap, Type} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';

const ICON_MAP: Record<string, LucideIcon> = {
  Cloud,
  Shield,
  Code,
  Zap,
};

export default function Services() {
  const services = useAppStore((state) => state.services);

  if (!services || services.length === 0) {
    return (
      <section id="services" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-500">No services available at the moment.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-slate-600">
            Comprehensive IT solutions designed to optimize your operations, secure your data, and drive your business forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {(services ?? []).map((service) => {
            const IconComponent = ICON_MAP[service.icon] || Zap;
            
            return (
              <Card 
                key={service.id} 
                className="border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full"
              >
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-slate-900">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-base text-slate-600 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}