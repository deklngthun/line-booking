import { useState } from 'react';

export interface ContactDetails {
    name: string;
    phone: string;
    email: string;
    notes: string;
}

interface Props {
    initialData: ContactDetails;
    onNext: (data: ContactDetails) => void;
    onBack: () => void;
}

export default function ContactInformation({ initialData, onNext, onBack }: Props) {
    const [data, setData] = useState<ContactDetails>(initialData);
    const [errors, setErrors] = useState<Partial<ContactDetails>>({});

    const validate = () => {
        const newErrors: Partial<ContactDetails> = {};
        if (!data.name.trim()) newErrors.name = 'Name is required';
        if (!data.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!data.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(data.email)) {
            newErrors.email = 'Email address is invalid';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validate()) {
            onNext(data);
        }
    };

    return (
        <div className="animate-fade-in flex flex-col h-full">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Details</h2>
            <p className="text-gray-500 mb-6 font-medium text-sm">Please provide your contact information.</p>

            <div className="space-y-4 mb-8 flex-1">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                    <input
                        type="text"
                        placeholder="John Doe"
                        className={`input-field ${errors.name ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
                        value={data.name}
                        onChange={(e) => setData({ ...data, name: e.target.value })}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                    <input
                        type="email"
                        placeholder="john@example.com"
                        className={`input-field ${errors.email ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
                        value={data.email}
                        onChange={(e) => setData({ ...data, email: e.target.value })}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                    <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        className={`input-field ${errors.phone ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
                        value={data.phone}
                        onChange={(e) => setData({ ...data, phone: e.target.value })}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Special Requests (Optional)</label>
                    <textarea
                        placeholder="Any specific instructions..."
                        rows={3}
                        className="input-field resize-none"
                        value={data.notes}
                        onChange={(e) => setData({ ...data, notes: e.target.value })}
                    />
                </div>
            </div>

            <div className="flex gap-3 mt-auto">
                <button className="btn-secondary" onClick={onBack}>
                    Back
                </button>
                <button className="btn-primary" onClick={handleNext}>
                    Review Booking
                </button>
            </div>
        </div>
    );
}
