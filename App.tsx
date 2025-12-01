
import React, { useState, useEffect, useRef } from 'react';
import StepIndicator from './components/StepIndicator';
import { useData } from './context/DataContext';
import Step1Promo from './components/steps/Step1Promo';
import Step2Customer from './components/steps/Step2Customer';
import Step3Config from './components/steps/Step3Config';
import Step4Extras from './components/steps/Step4Extras';
import AdminLoginModal from './components/admin/AdminLoginModal';
import AdminPanel from './components/admin/AdminPanel';
import Navigation from './components/shared/Navigation';

const App: React.FC = () => {
    const { currentStep, goToStep, order, data, isOrderConfigFinished, isOrderReadyForSubmission } = useData();
    const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
    const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
    // Fix: Changed NodeJS.Timeout to ReturnType<typeof setTimeout> for browser compatibility.
    const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleTitlePress = () => {
        pressTimer.current = setTimeout(() => {
            setIsAdminLoginOpen(true);
        }, 2000);
    };

    const handleTitleRelease = () => {
        if (pressTimer.current) {
            clearTimeout(pressTimer.current);
        }
    };
    
    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <Step1Promo />;
            case 2:
                return <Step2Customer />;
            case 3:
                return <Step3Config />;
            case 4:
                return <Step4Extras />;
            default:
                return <Step1Promo />;
        }
    };

    const isNextDisabled = () => {
        switch (currentStep) {
            case 1:
                return !order.promo;
            case 2:
                return !order.customerData.nombre || !order.customerData.pago || !order.customerData.tipoEntrega || (order.customerData.tipoEntrega === 'domicilio' && !order.customerData.direccion);
            case 3:
                return !isOrderConfigFinished;
            case 4:
                return !isOrderReadyForSubmission; // The final button is handled inside Step4Extras
            default:
                return true;
        }
    };
    
    if (isAdminLoggedIn) {
        return <AdminPanel onLogout={() => setIsAdminLoggedIn(false)} />;
    }

    return (
        <div className="max-w-5xl w-full bg-[rgba(42,26,78,0.95)] p-4 rounded-xl shadow-[0_0_0_4px_#1a0a2e,0_0_0_8px_#0a0517,0_10px_20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] relative overflow-hidden backdrop-blur-sm mb-20">
            <div className="absolute top-0 left-0 right-0 h-2 bg-[repeating-linear-gradient(90deg,#ff3d00,#ff3d00_10px,#ffab00_10px,#ffab00_20px)]"></div>

            <h1
                className="text-center text-base leading-tight text-[#ffeb3b] [text-shadow:3px_3px_0_#ff3d00] mb-5 cursor-pointer"
                onMouseDown={handleTitlePress}
                onMouseUp={handleTitleRelease}
                onTouchStart={handleTitlePress}
                onTouchEnd={handleTitleRelease}
            >
                NAKEREBA NARIMASEN TSUKURIMASU<br />HAZ TU PEDIDO
            </h1>

            <StepIndicator currentStep={currentStep} goToStep={goToStep} />
            
            <form id="orderForm" noValidate>
                {renderStep()}
                {currentStep < 4 && <Navigation isNextDisabled={isNextDisabled()} />}
            </form>
            
            <AdminLoginModal
                isOpen={isAdminLoginOpen}
                onClose={() => setIsAdminLoginOpen(false)}
                onLoginSuccess={() => {
                    setIsAdminLoggedIn(true);
                    setIsAdminLoginOpen(false);
                }}
            />

            <div className="absolute w-10 h-16 bottom-5 right-5 bg-[#ff3d00] rounded-t-lg z-10 before:content-[''] before:absolute before:top-2.5 before:left-2.5 before:w-2 before:h-2 before:bg-white before:rounded-full before:[box-shadow:15px_0_0_#fff] after:content-[''] after:absolute after:bottom-4 after:left-3 after:w-5 after:h-2 after:bg-white after:rounded-md"></div>
        </div>
    );
};

export default App;
