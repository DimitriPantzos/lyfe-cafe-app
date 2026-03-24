import { useApp } from '../../context/AppContext';
import { MacroBar } from '../ui/MacroBar';

export function Cart({ onNavigate }) {
  const { cart, removeFromCart, getCartTotals, logMeals } = useApp();
  const totals = getCartTotals();

  const handleCheckout = () => {
    // In a real app, this would process payment
    // For now, we'll just log the meals (add to consumed)
    logMeals();
    alert('Order placed! Meals logged to your daily macros.');
    onNavigate('home');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Header */}
        <div className="bg-white px-5 pt-12 pb-4">
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('order')} className="p-2 -ml-2">
              <span className="text-2xl">←</span>
            </button>
            <h1 className="font-bold text-xl">Your Cart</h1>
          </div>
        </div>

        {/* Empty State */}
        <div className="flex-1 flex flex-col items-center justify-center p-5">
          <span className="text-6xl mb-4">🛒</span>
          <h2 className="text-xl font-semibold text-gray-700">Your cart is empty</h2>
          <p className="text-gray-500 mt-2 text-center">
            Start building a custom plate or add a chef's creation
          </p>
          <button
            onClick={() => onNavigate('order')}
            className="mt-6 bg-black text-white px-8 py-3 rounded-full font-semibold"
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-48">
      {/* Header */}
      <div className="bg-white px-5 pt-12 pb-4 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('order')} className="p-2 -ml-2">
            <span className="text-2xl">←</span>
          </button>
          <h1 className="font-bold text-xl">Your Cart</h1>
          <span className="ml-auto text-gray-500">{cart.length} items</span>
        </div>
      </div>

      {/* Cart Items */}
      <div className="px-5 py-4 space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-gray-500 text-sm mt-1 capitalize">{item.type}</p>
                
                {/* Item details for custom builds */}
                {item.items && (
                  <div className="mt-2 text-xs text-gray-400">
                    {item.items.map(({ item: ing, grams }) => (
                      <span key={ing.id} className="mr-2">
                        {ing.name} ({grams}g)
                      </span>
                    ))}
                  </div>
                )}
              </div>
              
              <button
                onClick={() => removeFromCart(item.id)}
                className="p-2 text-gray-400 hover:text-red-500"
              >
                ✕
              </button>
            </div>

            {/* Macros */}
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center justify-between">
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
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">{item.calories} cal</span>
                  <span className="font-bold">${item.price.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="mx-5 mt-4 bg-white rounded-2xl p-5">
        <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
        
        {/* Total Macros */}
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-500">Total Calories</span>
            <span className="font-semibold">{totals.calories} cal</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Protein</span>
            <span className="font-semibold">{totals.protein}g</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Fats</span>
            <span className="font-semibold">{totals.fats}g</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Carbs</span>
            <span className="font-semibold">{totals.carbs}g</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Fiber</span>
            <span className="font-semibold">{totals.fiber}g</span>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-4 pt-4">
          <div className="flex justify-between text-lg">
            <span className="font-semibold">Total</span>
            <span className="font-bold">${totals.price.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Sticky Checkout */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-5 py-4 safe-bottom">
        {/* Macro Summary Bar */}
        <div className="flex items-center justify-between mb-3 text-sm">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-semibold">{totals.protein}g P</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-orange-400" />
              <span className="font-semibold">{totals.fats}g F</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-pink-500" />
              <span className="font-semibold">{totals.carbs}g C</span>
            </span>
          </div>
          <span className="bg-coral text-white px-3 py-1 rounded-full font-bold">
            {totals.calories} cal
          </span>
        </div>

        <button
          onClick={handleCheckout}
          className="w-full bg-black text-white py-4 rounded-full font-bold text-lg flex items-center justify-between px-6"
        >
          <span>Place Order</span>
          <span>${totals.price.toFixed(2)}</span>
        </button>

        <p className="text-center text-xs text-gray-400 mt-3">
          Macros will be logged to your daily tracker
        </p>
      </div>
    </div>
  );
}
