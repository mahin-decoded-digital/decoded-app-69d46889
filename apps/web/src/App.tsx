import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import ContactForm from "@/components/ContactForm";
import { useAppStore } from "@/store/useAppStore";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

function TestimonialsSection() {
  const testimonials = useAppStore((state) => state.testimonials);

  return (
    <section id="testimonials" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
            Client Testimonials
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground mx-auto">
            Don't just take our word for it. Here's what our partners have to say about working with TechConnect.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {(testimonials ?? []).map((testimonial) => (
            <Card key={testimonial.id} className="h-full flex flex-col bg-card">
              <CardHeader className="pb-4">
                <MessageSquare className="h-8 w-8 text-primary/40 mb-2" />
                <CardDescription className="text-lg italic text-foreground/80">
                  "{testimonial.text}"
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="font-bold text-foreground">
                  {testimonial.author}
                </div>
                <div className="text-sm text-primary font-medium">
                  {testimonial.company}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <TestimonialsSection />
        <section id="contact" className="py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
                  Ready to Get Started?
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Reach out today to discuss how we can elevate your IT infrastructure.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-slate-950 py-12 border-t border-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl leading-none">T</span>
            </div>
            <span className="text-xl font-bold text-slate-100">TechConnect</span>
          </div>
          <p className="text-slate-500">
            &copy; {new Date().getFullYear()} TechConnect Consulting. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const fetchAll = useAppStore((state) => state.fetchAll);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}