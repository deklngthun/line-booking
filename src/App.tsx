import { useState } from 'react';
import ServiceSelection, { type Service } from './components/ServiceSelection';
import TimeSelection, { type TimeSlot } from './components/TimeSelection';
import ContactInformation, { type ContactDetails } from './components/ContactInformation';
import Summary from './components/Summary';
import SuccessMessage from './components/SuccessMessage';

function App() {
  const [step, setStep] = useState(1);
  const [service, setService] = useState<Service | null>(null);
  const [time, setTime] = useState<TimeSlot | null>(null);
  const [contact, setContact] = useState<ContactDetails>({
    name: '',
    phone: '',
    email: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nextStep = () => setStep(s => Math.min(s + 1, 5));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));
  const resetBooking = () => {
    setStep(1);
    setService(null);
    setTime(null);
    setContact({ name: '', phone: '', email: '', notes: '' });
  };

  const submitBooking = async () => {
    setIsSubmitting(true);

    // REPLACE THIS URL WITH YOUR N8N WEBHOOK URL
    const WEBHOOK_URL = 'https://punnawich.app.n8n.cloud/webhook-test/line-booking';

    if (WEBHOOK_URL !== 'https://punnawich.app.n8n.cloud/webhook-test/line-booking') {
      try {
        await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            service,
            time,
            contact
          }),
        });
      } catch (error) {
        console.error('Error submitting to webhook:', error);
      }
    } else {
      // Simulate network request for demonstration if webhook not set
      await new Promise(resolve => setTimeout(resolve, 800));
    }

    setIsSubmitting(false);
    nextStep();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-primary-50 flex items-center justify-center p-4 selection:bg-primary-200">

      {/* Phone/Line App simulation container */}
      <div className="w-full max-w-md w-[400px] h-[750px] relative glass-card overflow-hidden shadow-2xl flex flex-col">

        {/* Header / Progress Bar */}
        <div className="px-6 pt-8 pb-4 bg-white/50 border-b border-gray-100 z-10 sticky top-0">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-lg font-bold text-gray-800 tracking-tight">Booking</h1>
            <span className="text-xs font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
              Step {step} of 5
            </span>
          </div>
          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-primary-500 h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          {step === 1 && (
            <ServiceSelection
              selectedService={service}
              onSelect={setService}
              onNext={nextStep}
            />
          )}
          {step === 2 && (
            <TimeSelection
              selectedTime={time}
              onSelect={setTime}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}
          {step === 3 && (
            <ContactInformation
              initialData={contact}
              onNext={(data) => {
                setContact(data);
                nextStep();
              }}
              onBack={prevStep}
            />
          )}
          {step === 4 && (
            <Summary
              service={service}
              time={time}
              contact={contact}
              isSubmitting={isSubmitting}
              onConfirm={submitBooking}
              onBack={prevStep}
            />
          )}
          {step === 5 && (
            <SuccessMessage onDone={resetBooking} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
