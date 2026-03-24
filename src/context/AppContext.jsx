import { createContext, useContext, useState, useCallback } from 'react';
import { calculateMacros, calculatePrice } from '../data/menu';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Daily macro goals
  const [dailyGoals] = useState({
    calories: 2000,
    protein: 150,
    fats: 67,
    carbs: 200,
    fiber: 30,
  });

  // Consumed macros (from logged meals)
  const [consumed, setConsumed] = useState({
    calories: 0,
    protein: 0,
    fats: 0,
    carbs: 0,
    fiber: 0,
  });

  // Cart items
  const [cart, setCart] = useState([]);

  // Current plate/smoothie being built
  const [currentBuild, setCurrentBuild] = useState({
    type: null, // 'plate' or 'smoothie'
    name: 'Custom Plate',
    items: [], // { item, grams }
  });

  // Calculate totals for current build
  const getBuildTotals = useCallback(() => {
    return currentBuild.items.reduce(
      (acc, { item, grams }) => {
        const macros = calculateMacros(item, grams);
        const price = calculatePrice(item, grams);
        return {
          calories: acc.calories + macros.calories,
          protein: acc.protein + macros.protein,
          fats: acc.fats + macros.fats,
          carbs: acc.carbs + macros.carbs,
          fiber: acc.fiber + macros.fiber,
          price: Math.round((acc.price + price) * 100) / 100,
        };
      },
      { calories: 0, protein: 0, fats: 0, carbs: 0, fiber: 0, price: 2.00 } // base price
    );
  }, [currentBuild.items]);

  // Add item to current build
  const addToBuild = useCallback((item, grams = item.defaultGrams) => {
    setCurrentBuild(prev => ({
      ...prev,
      items: [...prev.items, { item, grams }],
    }));
  }, []);

  // Remove item from current build
  const removeFromBuild = useCallback((itemId) => {
    setCurrentBuild(prev => ({
      ...prev,
      items: prev.items.filter(({ item }) => item.id !== itemId),
    }));
  }, []);

  // Update grams for an item in current build
  const updateBuildItemGrams = useCallback((itemId, grams) => {
    setCurrentBuild(prev => ({
      ...prev,
      items: prev.items.map(entry =>
        entry.item.id === itemId ? { ...entry, grams } : entry
      ),
    }));
  }, []);

  // Start new build
  const startBuild = useCallback((type) => {
    setCurrentBuild({
      type,
      name: type === 'plate' ? 'Custom Plate' : 'Custom Smoothie',
      items: [],
    });
  }, []);

  // Clear build
  const clearBuild = useCallback(() => {
    setCurrentBuild({
      type: null,
      name: 'Custom Plate',
      items: [],
    });
  }, []);

  // Add current build to cart
  const addBuildToCart = useCallback(() => {
    if (currentBuild.items.length === 0) return;
    
    const totals = getBuildTotals();
    setCart(prev => [
      ...prev,
      {
        id: Date.now(),
        type: currentBuild.type,
        name: currentBuild.name,
        items: [...currentBuild.items],
        ...totals,
      },
    ]);
    clearBuild();
  }, [currentBuild, getBuildTotals, clearBuild]);

  // Add pre-made item to cart
  const addToCart = useCallback((item) => {
    setCart(prev => [
      ...prev,
      {
        id: Date.now(),
        type: 'premade',
        name: item.name,
        ...item.macros,
        price: item.price,
      },
    ]);
  }, []);

  // Remove from cart
  const removeFromCart = useCallback((cartItemId) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
  }, []);

  // Get cart totals
  const getCartTotals = useCallback(() => {
    return cart.reduce(
      (acc, item) => ({
        calories: acc.calories + item.calories,
        protein: acc.protein + item.protein,
        fats: acc.fats + item.fats,
        carbs: acc.carbs + item.carbs,
        fiber: acc.fiber + item.fiber,
        price: Math.round((acc.price + item.price) * 100) / 100,
      }),
      { calories: 0, protein: 0, fats: 0, carbs: 0, fiber: 0, price: 0 }
    );
  }, [cart]);

  // Log meals (mark as consumed)
  const logMeals = useCallback(() => {
    const totals = getCartTotals();
    setConsumed(prev => ({
      calories: prev.calories + totals.calories,
      protein: prev.protein + totals.protein,
      fats: prev.fats + totals.fats,
      carbs: prev.carbs + totals.carbs,
      fiber: prev.fiber + totals.fiber,
    }));
    setCart([]);
  }, [getCartTotals]);

  return (
    <AppContext.Provider
      value={{
        dailyGoals,
        consumed,
        cart,
        currentBuild,
        getBuildTotals,
        addToBuild,
        removeFromBuild,
        updateBuildItemGrams,
        startBuild,
        clearBuild,
        addBuildToCart,
        addToCart,
        removeFromCart,
        getCartTotals,
        logMeals,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
