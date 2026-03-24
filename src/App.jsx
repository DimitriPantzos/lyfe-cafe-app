import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Home } from './components/screens/Home';
import { Order } from './components/screens/Order';
import { PlateBuilder } from './components/screens/PlateBuilder';
import { SmoothieBuilder } from './components/screens/SmoothieBuilder';
import { Cart } from './components/screens/Cart';

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const { cart } = useApp();

  const navigate = (screen) => {
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <Home onNavigate={navigate} />;
      case 'order':
        return <Order onNavigate={navigate} />;
      case 'plate-builder':
        return <PlateBuilder onNavigate={navigate} />;
      case 'smoothie-builder':
        return <SmoothieBuilder onNavigate={navigate} />;
      case 'cart':
        return <Cart onNavigate={navigate} />;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  const showBottomNav = !['plate-builder', 'smoothie-builder'].includes(currentScreen);

  return (
    <div className="max-w-md mx-auto bg-[#F0F0F0] min-h-screen relative">
      <div key={currentScreen} className="animate-fade-in">
        {renderScreen()}
      </div>

      {showBottomNav && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 safe-bottom z-50 shadow-[0_-1px_0_rgba(0,0,0,0.05)]">
          <div className="max-w-md mx-auto flex items-center justify-around py-2">
            <NavItem
              label="Home"
              active={currentScreen === 'home'}
              onClick={() => navigate('home')}
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={currentScreen === 'home' ? 2.5 : 1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              }
            />

            <NavItem
              label="Log"
              active={false}
              onClick={() => {}}
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              }
            />

            {/* Center Add Button */}
            <button
              onClick={() => navigate('order')}
              className="w-14 h-14 bg-coral rounded-full flex items-center justify-center text-white -mt-5 shadow-lg shadow-coral/30 active:scale-90 transition-transform"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </button>

            <NavItem
              label="Order"
              active={currentScreen === 'order' || currentScreen === 'cart'}
              onClick={() => navigate('order')}
              badge={cart.length > 0 ? cart.length : null}
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={currentScreen === 'order' || currentScreen === 'cart' ? 2.5 : 1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              }
            />

            <NavItem
              label="Discover"
              active={false}
              onClick={() => {}}
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              }
            />
          </div>
        </nav>
      )}
    </div>
  );
}

function NavItem({ icon, label, active, onClick, badge }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center py-1.5 px-3 relative transition-colors ${
        active ? 'text-coral' : 'text-gray-400'
      }`}
    >
      <div className="relative">
        {icon}
        {badge && (
          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-coral text-white text-[9px] rounded-full flex items-center justify-center font-bold">
            {badge}
          </span>
        )}
      </div>
      <span className="text-[10px] mt-1 font-medium">{label}</span>
    </button>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
