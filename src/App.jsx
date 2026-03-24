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

  // Don't show bottom nav on builder screens
  const showBottomNav = !['plate-builder', 'smoothie-builder'].includes(currentScreen);

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen relative">
      {renderScreen()}

      {/* Bottom Navigation */}
      {showBottomNav && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-bottom">
          <div className="max-w-md mx-auto flex items-center justify-around py-2">
            <NavItem
              icon="🏠"
              label="Home"
              active={currentScreen === 'home'}
              onClick={() => navigate('home')}
            />
            <NavItem
              icon="📋"
              label="Log"
              active={false}
              onClick={() => {}}
            />
            
            {/* Center Add Button */}
            <button
              onClick={() => navigate('order')}
              className="w-14 h-14 bg-black rounded-full flex items-center justify-center text-white text-2xl -mt-4 shadow-lg"
            >
              +
            </button>
            
            <NavItem
              icon="🍽️"
              label="Order"
              active={currentScreen === 'order'}
              onClick={() => navigate('order')}
              badge={cart.length > 0 ? cart.length : null}
            />
            <NavItem
              icon="🧭"
              label="Discover"
              active={false}
              onClick={() => {}}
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
      className={`flex flex-col items-center py-2 px-3 relative ${
        active ? 'text-coral' : 'text-gray-400'
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="text-xs mt-1">{label}</span>
      {badge && (
        <span className="absolute -top-1 right-0 w-5 h-5 bg-coral text-white text-xs rounded-full flex items-center justify-center">
          {badge}
        </span>
      )}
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
