import { useState, useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Loader2, CheckCircle, AlertTriangle } from "lucide-react";

export default function ContactForm() {
  const submitContactForm = useAppStore((state) => state.submitContactForm);
  const contactFormStatus = useAppStore((state) => state.contactFormStatus);
  const resetContactForm = useAppStore((state) => state.resetContactForm);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      resetContactForm();
    };
  }, [resetContactForm]);

  useEffect(() => {
    if (contactFormStatus === "success") {
      setFormData({ name: "", email: "", message: "" });
    }
  }, [contactFormStatus]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    await submitContactForm(formData);
  };

  if (contactFormStatus === "success") {
    return (
      <Card className="w-full max-w-lg mx-auto border-primary/20 shadow-lg">
        <CardContent className="pt-10 pb-8 flex flex-col items-center text-center space-y-4">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            <CheckCircle className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-2xl">Message Sent!</CardTitle>
          <CardDescription className="text-base">
            Thank you for reaching out. We've received your message and will get back to you shortly.
          </CardDescription>
          <Button
            variant="outline"
            className="mt-6"
            onClick={resetContactForm}
          >
            Send Another Message
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-lg mx-auto shadow-md">
      <CardHeader>
        <CardTitle className="text-2xl">Get in Touch</CardTitle>
        <CardDescription>
          Fill out the form below and our IT experts will contact you to discuss your project.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {contactFormStatus === "error" && (
            <div className="p-3 mb-4 text-sm text-destructive-foreground bg-destructive/90 rounded-md flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              There was an error sending your message. Please try again.
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={contactFormStatus === "submitting"}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={contactFormStatus === "submitting"}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Project Details</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Tell us about your IT needs..."
              rows={5}
              value={formData.message}
              onChange={handleChange}
              required
              disabled={contactFormStatus === "submitting"}
              className="resize-none"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full"
            disabled={contactFormStatus === "submitting"}
          >
            {contactFormStatus === "submitting" ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending Message...
              </>
            ) : (
              "Send Message"
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}