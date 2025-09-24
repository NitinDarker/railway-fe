"use client";

import { useState } from 'react';
import { inspectionApi } from '../lib/apiClient';

interface Props {
    fittingId: string;
    qrCode: string; // Keep qrCode to navigate back to the same details page
    setPage: (page: 'details') => void;
}

export default function NewInspectionScreen({ fittingId, setPage, qrCode }: Props) {
    const [result, setResult] = useState('Pass');
    const [remarks, setRemarks] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess(false);
        try {
            await inspectionApi.create({ fitting_id: fittingId, result, remarks });
            setSuccess(true);
            setTimeout(() => {
                setPage('details');
            }, 1500);
        } catch (err: any) {
            setError(err.message || 'Submission failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <button onClick={() => setPage('details')} className="mb-6 bg-gray-200 py-2 px-4 rounded-md hover:bg-gray-300">
                &larr; Back to Details
            </button>
            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-6">New Inspection</h2>
                {success && <p className="text-green-500 mb-4">Inspection submitted successfully!</p>}
                {error && <p className="text-red-500 mb-4">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block font-bold mb-2">Result</label>
                        <select
                            value={result}
                            onChange={(e) => setResult(e.target.value)}
                            className="w-full p-2 border rounded-md"
                        >
                            <option>Pass</option>
                            <option>Fail</option>
                            <option>Requires Attention</option>
                        </select>
                    </div>
                    <div className="mb-6">
                        <label className="block font-bold mb-2">Remarks</label>
                        <textarea
                            value={remarks}
                            onChange={(e) => setRemarks(e.target.value)}
                            className="w-full p-2 border rounded-md h-32"
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-blue-300"
                    >
                        {loading ? 'Submitting...' : 'Submit Inspection'}
                    </button>
                </form>
            </div>
        </div>
    );
}
