import { create } from 'zustand';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  author: string;
  company: string;
  text: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface AppState {
  services: Service[];
  portfolio: PortfolioProject[];
  testimonials: Testimonial[];
  contactFormStatus: 'idle' | 'submitting' | 'success' | 'error';
  submitContactForm: (data: ContactFormData) => Promise<void>;
  resetContactForm: () => void;
  fetchAll: () => Promise<void>;
}

export const useAppStore = create<AppState>()((set) => ({
  services: [],
  portfolio: [],
  testimonials: [],
  contactFormStatus: 'idle',

  fetchAll: async () => {
    try {
      const [servicesRes, portfolioRes, testimonialsRes] = await Promise.all([
        fetch('/api/services'),
        fetch('/api/portfolio'),
        fetch('/api/testimonials')
      ]);

      if (servicesRes.ok && portfolioRes.ok && testimonialsRes.ok) {
        const services = await servicesRes.json();
        const portfolio = await portfolioRes.json();
        const testimonials = await testimonialsRes.json();

        set({ services, portfolio, testimonials });
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    }
  },

  submitContactForm: async (data: ContactFormData) => {
    set({ contactFormStatus: 'submitting' });
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      if (!res.ok) throw new Error('Failed to submit');
      
      set({ contactFormStatus: 'success' });
    } catch (error) {
      set({ contactFormStatus: 'error' });
    }
  },

  resetContactForm: () => {
    set({ contactFormStatus: 'idle' });
  }
}));