export default function StartScreen({ onStart }: { onStart: () => void }) {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0f1226] text-white">

            <h1 className="text-4xl sm:text-6xl font-playfair text-center mb-8">
                Udah siap belum? ❤️
            </h1>

            <button
                onClick={onStart}
                className="px-8 py-3 bg-red-500 rounded-full text-white shadow-lg hover:scale-105 transition"
            >
                Sudah ❤️
            </button>
        </div>
    );
}