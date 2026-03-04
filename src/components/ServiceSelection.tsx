
export interface Service {
    id: string;
    name: string;
    price: string;
    duration: string;
    icon: string;
}

const services: Service[] = [
    { id: '1', name: 'General Consultation', price: '$50', duration: '30 min', icon: '🩺' },
    { id: '2', name: 'Specialist Visit', price: '$120', duration: '45 min', icon: '👨‍⚕️' },
    { id: '3', name: 'Follow-up Check', price: '$30', duration: '15 min', icon: '📝' },
];

interface Props {
    selectedService: Service | null;
    onSelect: (service: Service) => void;
    onNext: () => void;
}

export default function ServiceSelection({ selectedService, onSelect, onNext }: Props) {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Choose a Service</h2>
            <p className="text-gray-500 mb-6 font-medium text-sm">Select the type of appointment you need.</p>

            <div className="space-y-4 mb-8">
                {services.map((service) => (
                    <div
                        key={service.id}
                        onClick={() => onSelect(service)}
                        className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center gap-4 hover:shadow-md
              ${selectedService?.id === service.id
                                ? 'border-primary-500 bg-primary-50'
                                : 'border-gray-100 bg-white hover:border-primary-200'
                            }`}
                    >
                        <div className="text-3xl bg-white p-2 rounded-lg shadow-sm">{service.icon}</div>
                        <div className="flex-1">
                            <h3 className="font-semibold text-gray-800">{service.name}</h3>
                            <p className="text-sm text-gray-500">{service.duration} • {service.price}</p>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
              ${selectedService?.id === service.id ? 'border-primary-500 bg-primary-500' : 'border-gray-300'}
            `}>
                            {selectedService?.id === service.id && (
                                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <button
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!selectedService}
                onClick={onNext}
            >
                Continue
            </button>
        </div>
    );
}
