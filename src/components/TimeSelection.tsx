import { useMemo, useState } from 'react';

export interface TimeSlot {
    date: string;
    time: string;
}

interface Props {
    selectedTime: TimeSlot | null;
    onSelect: (time: TimeSlot) => void;
    onNext: () => void;
    onBack: () => void;
}

// Mock dates for next 3 days
const getDates = () => {
    const dates = [];
    for (let i = 0; i < 3; i++) {
        const d = new Date();
        d.setDate(d.getDate() + i + 1); // start tomorrow
        dates.push(d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
    }
    return dates;
};

const times = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:30 PM'];

export default function TimeSelection({ selectedTime, onSelect, onNext, onBack }: Props) {
    const dates = useMemo(() => getDates(), []);
    const [activeDate, setActiveDate] = useState(dates[0]);

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Select a Time</h2>
            <p className="text-gray-500 mb-6 font-medium text-sm">Choose your preferred date and time.</p>

            {/* Date selector */}
            <div className="flex gap-2 overflow-x-auto pb-4 mb-2 scrollbar-hide">
                {dates.map((date) => (
                    <button
                        key={date}
                        onClick={() => setActiveDate(date)}
                        className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-colors
              ${activeDate === date
                                ? 'bg-gray-800 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {date}
                    </button>
                ))}
            </div>

            {/* Time grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
                {times.map((time) => {
                    const isSelected = selectedTime?.date === activeDate && selectedTime?.time === time;
                    return (
                        <button
                            key={time}
                            onClick={() => onSelect({ date: activeDate, time })}
                            className={`py-3 rounded-lg border text-sm font-semibold transition-all
                ${isSelected
                                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                                    : 'border-gray-200 text-gray-700 hover:border-primary-300 hover:bg-gray-50'
                                }`}
                        >
                            {time}
                        </button>
                    )
                })}
            </div>

            <div className="flex gap-3 mt-auto">
                <button className="btn-secondary" onClick={onBack}>
                    Back
                </button>
                <button
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!selectedTime}
                    onClick={onNext}
                >
                    Continue
                </button>
            </div>
        </div>
    );
}
