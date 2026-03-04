import type { Service } from './ServiceSelection';
import type { TimeSlot } from './TimeSelection';
import type { ContactDetails } from './ContactInformation';

interface Props {
    service: Service | null;
    time: TimeSlot | null;
    contact: ContactDetails | null;
    isSubmitting?: boolean;
    onConfirm: () => void;
    onBack: () => void;
}

export default function Summary({ service, time, contact, isSubmitting = false, onConfirm, onBack }: Props) {
    return (
        <div className="animate-fade-in flex flex-col h-full">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Summary</h2>
            <p className="text-gray-500 mb-6 font-medium text-sm">Review your booking details before confirming.</p>

            <div className="space-y-4 mb-8 flex-1">
                {/* Service Details */}
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Service</p>
                    <div className="flex justify-between items-center">
                        <span className="font-semibold text-gray-800">{service?.name}</span>
                        <span className="font-bold text-primary-600">{service?.price}</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{service?.duration}</p>
                </div>

                {/* Time Details */}
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Date & Time</p>
                    <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="font-semibold text-gray-800">{time?.date} at {time?.time}</span>
                    </div>
                </div>

                {/* Contact Details */}
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Your Details</p>
                    <p className="font-semibold text-gray-800">{contact?.name}</p>
                    <p className="text-sm text-gray-600 mt-1">{contact?.email}</p>
                    <p className="text-sm text-gray-600">{contact?.phone}</p>
                    {contact?.notes && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Notes</p>
                            <p className="text-sm text-gray-600 italic">"{contact.notes}"</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex gap-3 mt-auto">
                <button className="btn-secondary disabled:opacity-50" onClick={onBack} disabled={isSubmitting}>
                    Back
                </button>
                <button className="btn-primary disabled:opacity-50" onClick={onConfirm} disabled={isSubmitting}>
                    {isSubmitting ? 'Confirming...' : 'Confirm Booking'}
                </button>
            </div>
        </div>
    );
}
