"use client";

import { useEffect, useState } from 'react';
import { fittingApi } from '../lib/apiClient';
import { Fitting, Inspection } from '../lib/types';

interface Props {
    qrCode: string;
    setPage: (page: 'home' | 'newInspection') => void;
    setFittingId: (id: string) => void;
}

export default function DetailsScreen({ qrCode, setPage, setFittingId }: Props) {
    const [details, setDetails] = useState<(Fitting & { inspections: Inspection[] }) | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fittingApi.getDetails(qrCode)
            .then(setDetails)
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, [qrCode]);

    if (loading) return <p>Loading details...</p>;
    if (error) return <p className="text-red-500">{error}</p>;
    if (!details) return <p>No details found.</p>;

    return (
        <div>
            <button onClick={() => setPage('home')} className="mb-6 bg-gray-200 py-2 px-4 rounded-md hover:bg-gray-300">
                &larr; Back to Dashboard
            </button>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4">Fitting Details</h2>
                <p><strong>QR Code:</strong> {details.qr_code_hash}</p>
                <p><strong>Lot Number:</strong> {details.lot_number}</p>
                <button
                    onClick={() => {
                        setFittingId(details.id);
                        setPage('newInspection');
                    }}
                    className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-md my-4 hover:bg-green-700"
                >
                    Submit New Inspection
                </button>
                <h3 className="text-xl font-semibold mt-6 mb-4">Inspection History</h3>
                <ul className="space-y-4">
                    {details.inspections.map(insp => (
                        <li key={insp.id} className="p-4 bg-gray-50 rounded-md border">
                            <p><strong>Date:</strong> {new Date(insp.inspection_date).toLocaleString()}</p>
                            <p><strong>Result:</strong> {insp.result}</p>
                            <p><strong>Remarks:</strong> {insp.remarks}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
