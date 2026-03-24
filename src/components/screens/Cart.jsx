import { useApp } from '../../context/AppContext';
import { MacroBar } from '../ui/MacroBar';

export function Cart({ onNavigate }) {
  const { cart, removeFromCart, getCartTotals, logMeals } = useApp();
  const totals = getCartTotals();

  const handleCheckout = () => {
    logMeals();
    alert('Order placed! Macros logged to your daily tracker.');
    onNavigate('home');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#F0F0F0] flex flex-col">
        <div className="bg-white px-5 pt-12 pb-4 shadow-sm">
          <div className="flex items-center gap-3">
            <button onClick={() => onNavigate('order')} className="p-2 -ml-2 active:scale-90 transition-transform">
              <svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="font-bold text-xl text-gray-900">Your Cart</h1>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-8 animate-fade-in">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-9 h-9 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-gray-700">Your cart is empty</h2>
          <p className="text-gray-400 mt-2 text-sm text-center leading-relaxed">
            Start building a custom plate or add a chef's creation
          </p>
          <button
            onClick={() => onNavigate('order')}
            className="mt-6 bg-black text-white px-8 py-3 rounded-full font-bold text-sm active:scale-95 transition-transform"
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F0F0] pb-44">
      {/* Header */}
      <div className="bg-white px-5 pt-12 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate('order')} className="p-2 -ml-2 active:scale-90 transition-transform">
            <svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="font-bold text-xl text-gray-900">Your Cart</h1>
          <span className="ml-auto text-sm text-gray-400 font-medium">{cart.length} item{cart.length !== 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* Cart Items */}
      <div className="px-4 py-4 space-y-3">
        {cart.map((item, i) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl p-4 shadow-sm animate-fade-in-up"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base text-gray-900">{item.name}</h3>
                <p className="text-gray-400 text-xs mt-0.5 capitalize">{item.type === 'premade' ? 'Chef\'s Selection' : `Custom ${item.type}`}</p>

                {item.items && item.items.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {item.items.map(({ item: ing, grams }) => (
                      <span key={ing.id} className="text-[10px] bg-gray-50 text-gray-500 px-2 py-0.5 rounded-full">
                        {ing.name} {grams}g
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 flex-shrink-0 active:scale-90 transition-transform"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
              <MacroBar
                macros={{
                  protein: item.protein,
                  fats: item.fats,
                  carbs: item.carbs,
                  fiber: item.fiber,
                }}
                size="sm"
                showLabels={false}
              />
              <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                <span className="text-xs text-gray-400">{item.calories} cal</span>
                <span className="font-bold text-gray-900">${item.price.toFixed(2)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="mx-4 mt-2 bg-white rounded-2xl p-4 shadow-sm">
        <h3 className="font-bold text-sm text-gray-900 mb-3">Order Summary</h3>

        <div className="space-y-2.5 text-sm">
          {[
            { label: 'Total Calories', value: `${totals.calories} cal` },
            { label: 'Protein', value: `${totals.protein}g` },
            { label: 'Fats', value: `${totals.fats}g` },
            { label: 'Carbs', value: `${totals.carbs}g` },
            { label: 'Fiber', value: `${totals.fiber}g` },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between">
              <span className="text-gray-400">{label}</span>
              <span className="font-semibold text-gray-900">{value}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 mt-3 pt-3">
          <div className="flex justify-between">
            <span className="font-bold text-gray-900">Total</span>
            <span className="font-bold text-xl text-gray-900">${totals.price.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Sticky Checkout */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-4 safe-bottom shadow-[0_-4px_24px_rgba(0,0,0,0.06)]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-bold text-gray-700">{totals.protein}g</span>
              <span className="text-gray-400">P</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-orange-400" />
              <span className="font-bold text-gray-700">{totals.fats}g</span>
              <span className="text-gray-400">F</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-pink-500" />
              <span className="font-bold text-gray-700">{totals.carbs}g</span>
              <span className="text-gray-400">C</span>
            </span>
          </div>
          <span className="bg-coral text-white px-3 py-1 rounded-full text-xs font-bold">
            {totals.calories} cal
          </span>
        </div>

        <button
          onClick={handleCheckout}
          className="w-full bg-black text-white py-4 rounded-full font-bold text-base flex items-center justify-between px-6 active:scale-[0.98] transition-transform"
        >
          <span>Place Order</span>
          <span>${totals.price.toFixed(2)}</span>
        </button>

        <p className="text-center text-xs text-gray-400 mt-2">
          Macros will be logged to your daily tracker
        </p>
      </div>
    </div>
  );
}
