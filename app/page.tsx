"use client";

import { useState } from 'react';
import { useAuth } from './lib/auth';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import DetailsScreen from './components/DetailsScreen';
import NewInspectionScreen from './components/NewInspectScreen';

type Page = 'home' | 'details' | 'newInspection';

export default function Home() {
    const { token, isLoading } = useAuth();
    const [page, setPage] = useState<Page>('home');
    const [qrCode, setQrCode] = useState<string | null>(null);
    const [fittingId, setFittingId] = useState<string | null>(null);

    const navigate = (targetPage: Page) => {
        if (targetPage === 'home') {
            setQrCode(null);
            setFittingId(null);
        }
        setPage(targetPage);
    };

    if (isLoading) {
        return <div className="flex h-screen items-center justify-center"><p>Loading...</p></div>;
    }

    if (!token) {
        return <LoginScreen />;
    }

    const renderPage = () => {
        switch (page) {
            case 'details':
                return <DetailsScreen qrCode={qrCode!} setPage={navigate} setFittingId={setFittingId} />;
            case 'newInspection':
                return <NewInspectionScreen fittingId={fittingId!} setPage={navigate} qrCode={qrCode!} />;
            case 'home':
            default:
                return (
                  <div>
                    <HomeScreen setPage={navigate} setQrCode={setQrCode} />
                  </div>
                );
        }
    };

    return <main className="container mx-auto max-w-7xl p-4">{renderPage()}</main>;
}
