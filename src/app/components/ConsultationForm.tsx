import { useFormSubmission } from '../hooks/useFormSubmission';
import { motion } from 'framer-motion';
import { X, CheckCircle, AlertTriangle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface ConsultationFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ConsultationForm({ isOpen, onClose }: ConsultationFormProps) {
  const {
    submitToGoogleSheets,
    loading,
    error,
    success,
    reset,
  } = useFormSubmission();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries()) as { [key: string]: string };
    
    // Split name into first and last name
    const nameParts = data.name.split(' ');
    data.firstName = nameParts[0] || '';
    data.lastName = nameParts.slice(1).join(' ') || '';

    await submitToGoogleSheets(data, 'Consultation');
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="bg-background rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-border"
      >
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border bg-background/80 backdrop-blur-md">
          <h2 className="text-2xl font-bold text-foreground">Free Consultation</h2>
          <button
            onClick={handleClose}
            className="text-muted-foreground hover:text-foreground transition-colors rounded-full p-1"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-8">
          {success ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-8"
            >
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-2">Submission Successful!</h3>
              <p className="text-muted-foreground mb-6">
                Thank you for your request. We will be in touch shortly to schedule your consultation.
              </p>
              <Button onClick={handleClose} className="w-full">
                Close
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-destructive/10 border border-destructive/50 text-destructive text-sm rounded-lg p-4 flex items-center space-x-3">
                  <AlertTriangle size={20} />
                  <p>{error}</p>
                </div>
              )}

              <div>
                <Label htmlFor="name" className="text-muted-foreground">Full Name *</Label>
                <Input id="name" name="name" required placeholder="John Doe" />
              </div>

              <div>
                <Label htmlFor="email" className="text-muted-foreground">Email Address *</Label>
                <Input id="email" name="email" type="email" required placeholder="john@example.com" />
              </div>

              <div>
                <Label htmlFor="phone" className="text-muted-foreground">Phone Number</Label>
                <Input id="phone" name="phone" type="tel" placeholder="+1 (555) 123-4567" />
              </div>

              <div>
                <Label htmlFor="companyName" className="text-muted-foreground">Company Name</Label>
                <Input id="companyName" name="companyName" placeholder="Acme Inc." />
              </div>

              <div>
                <Label htmlFor="service" className="text-muted-foreground">Service of Interest *</Label>
                <Select name="service" required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Web Design & Development">Web Design & Development</SelectItem>
                    <SelectItem value="E-commerce Solutions">E-commerce Solutions</SelectItem>
                    <SelectItem value="Digital Marketing">Digital Marketing</SelectItem>
                    <SelectItem value="SEO & Analytics">SEO & Analytics</SelectItem>
                    <SelectItem value="Cloud Services">Cloud Services</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="meetingTime" className="text-muted-foreground">Preferred Meeting Time</Label>
                <Input id="meetingTime" name="meetingTime" type="datetime-local" />
              </div>

              <Button type="submit" disabled={loading} className="w-full font-semibold py-3">
                {loading ? 'Submitting...' : 'Request Consultation'}
              </Button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
