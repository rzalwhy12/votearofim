    "use client";
    import { useState } from 'react';
    import { Vote } from 'lucide-react';

    function App() {
    const [name, setName] = useState('');
    const [city, setCity] = useState('');

    const handleVote = () => {
        if (!name.trim() || !city.trim()) {
        alert('Mohon isi nama dan kota asal Anda');
        return;
        }

        const message = `${name} - ${city} - AROFIM`;
        const whatsappUrl = `https://wa.me/6287789007823?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-blue-50 py-8 px-4">
        <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-linear-to-r from-blue-600 to-blue-800 p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full flex items-center justify-center shadow-lg">
                <Vote className="w-16 h-16 text-blue-600" />
                </div>
                <h1 className="text-4xl font-bold text-white mb-2">VOTE AROFIM</h1>
                <p className="text-blue-100 text-lg">Dukung AROFIM Sekarang!</p>
            </div>

            <div className="p-8">
                <div className="mb-8 text-center">
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                    Suaramu Sangat Berarti
                </h2>
                <p className="text-gray-600">
                    Isi form di bawah ini dan berikan dukunganmu untuk AROFIM
                </p>
                </div>

                <div className="space-y-6">
                <div>
                    <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                    Nama Lengkap
                    </label>
                    <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masukkan nama Anda"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    />
                </div>

                <div>
                    <label
                    htmlFor="city"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                    Kota Asal
                    </label>
                    <input
                    type="text"
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Masukkan kota asal Anda"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    />
                </div>

                <button
                    onClick={handleVote}
                    className="w-full bg-linear-to-r from-blue-600 to-blue-800 text-white font-bold py-4 px-6 rounded-lg hover:from-blue-700 hover:to-blue-900 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                    <Vote className="w-5 h-5" />
                    VOTE AROFIM SEKARANG
                </button>
                </div>

                <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
                <p className="text-sm text-gray-600 text-center">
                    Dengan menekan tombol vote, Anda akan diarahkan ke WhatsApp
                    untuk mengirim dukungan Anda
                </p>
                </div>
            </div>
            </div>

            <div className="text-center mt-6 text-gray-500 text-sm">
            <p>&copy; 2025 Vote AROFIM. Setiap suara sangat berarti.</p>
            </div>
        </div>
        </div>
    );
    }

    export default App;
