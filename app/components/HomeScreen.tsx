"use client";

import { useState } from 'react';
import { useAuth } from '../lib/auth';

interface Props {
    setPage: (page: 'details') => void;
    setQrCode: (qrCode: string) => void;
}

export default function HomeScreen({ setPage, setQrCode }: Props) {
    const { logout } = useAuth();
    const [inputValue, setInputValue] = useState('');

    const handleSearch = () => {
        if (inputValue.trim()) {
            setQrCode(inputValue.trim());
            setPage('details');
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <button onClick={logout} className="bg-red-500 text-white font-bold py-2 px-4 rounded-md hover:bg-red-600">
                    Logout
                </button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
                <h2 className="text-xl font-semibold mb-4">Find Fitting by QR Code</h2>
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Enter QR code"
                        className="flex-grow w-full px-3 py-2 border rounded-md text-gray-700"
                    />
                    <button onClick={handleSearch} className="bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700">
                        Search
                    </button>
                </div>
            </div>
        </div>
    );
}
