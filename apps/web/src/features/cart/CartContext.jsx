import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const STORAGE_KEY = 'plataforma3d.cart';
const CartContext = createContext(null);

// Elemento: { key, productId, name, basePrice, quantity, customization }
function reducer(state, action) {
  switch (action.type) {
    case 'add':
      return [...state, { ...action.item, key: crypto.randomUUID(), quantity: action.item.quantity || 1 }];
    case 'setQuantity':
      return state.map((i) => (i.key === action.key ? { ...i, quantity: Math.max(1, action.quantity) } : i));
    case 'remove':
      return state.filter((i) => i.key !== action.key);
    case 'clear':
      return [];
    default:
      return state;
  }
}

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo(() => {
    const quotedItems = items.filter((i) => i.basePrice !== null);
    return {
      items,
      count: items.reduce((n, i) => n + i.quantity, 0),
      // Subtotal solo de lo que tiene precio; lo "por cotizar" se indica aparte (F5.6, F5.7).
      subtotal: quotedItems.reduce((sum, i) => sum + i.basePrice * i.quantity, 0),
      hasPendingQuote: items.some((i) => i.basePrice === null),
      add: (item) => dispatch({ type: 'add', item }),
      setQuantity: (key, quantity) => dispatch({ type: 'setQuantity', key, quantity }),
      remove: (key) => dispatch({ type: 'remove', key }),
      clear: () => dispatch({ type: 'clear' }),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
