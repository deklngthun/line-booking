
interface Props {
    onDone: () => void;
}

export default function SuccessMessage({ onDone }: Props) {
    return (
        <div className="animate-slide-up flex flex-col items-center justify-center h-full text-center py-8">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mb-6">
                <div className="w-14 h-14 bg-primary-500 text-white rounded-full flex items-center justify-center animate-[pop_0.5s_ease-out]">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
            <p className="text-gray-500 mb-8 max-w-xs">
                Your appointment has been successfully booked. We've sent a confirmation email with all the details.
            </p>

            <button className="btn-primary w-full mt-auto" onClick={onDone}>
                Done
            </button>

            <style>{`
        @keyframes pop {
          0% { transform: scale(0.5); opacity: 0; }
          70% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); }
        }
      `}</style>
        </div>
    );
}
