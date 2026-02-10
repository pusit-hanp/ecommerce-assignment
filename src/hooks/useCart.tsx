"use client";

import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
  ReactNode,
} from "react";
import { CartItem, Product } from "@/types";
import { flattenCart } from "@/utils/flattenCart";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: "ADD_ITEM"; payload: Product }
  | { type: "REMOVE_ITEM"; payload: number }
  | { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_CART" }
  | { type: "SET_CART"; payload: CartItem[] };

const initialState: CartState = {
  items: [],
  isOpen: false,
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i,
          ),
          isOpen: true,
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
        isOpen: true,
      };
    }
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
      };
    case "UPDATE_QUANTITY":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload.id
            ? { ...i, quantity: Math.max(1, action.payload.quantity) }
            : i,
        ),
      };
    case "CLEAR_CART":
      return { ...state, items: [] };
    case "TOGGLE_CART":
      return { ...state, isOpen: !state.isOpen };
    case "SET_CART":
      return { ...state, items: action.payload };
    default:
      return state;
  }
};

const CartContext = createContext<{
  state: CartState;
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  toggleCart: () => void;
  exportCart: () => void;
  total: number;
} | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("ecommerce-cart");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: "SET_CART", payload: parsed });
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("ecommerce-cart", JSON.stringify(state.items));
    }
  }, [state.items, isHydrated]);

  const addToCart = (product: Product) =>
    dispatch({ type: "ADD_ITEM", payload: product });
  const removeFromCart = (id: number) =>
    dispatch({ type: "REMOVE_ITEM", payload: id });
  const updateQuantity = (id: number, quantity: number) =>
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
  const toggleCart = () => dispatch({ type: "TOGGLE_CART" });

  const exportCart = () => {
    const dataToExport = {
      cartItems: state.items,
      meta: {
        totalPrice: state.items.reduce(
          (acc, item) => acc + item.price * item.quantity,
          0,
        ),
        timestamp: new Date().toISOString(),
      },
    };

    const flattened = flattenCart(dataToExport);
    console.log("--- EXPORTED CART FLATTENED ---");
    console.log(flattened);
    alert("Cart exported to Console (F12)!");
  };

  const total = state.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  // Prevent hydration mismatch
  if (!isHydrated) return null;

  return (
    <CartContext.Provider
      value={{
        state,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleCart,
        exportCart,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
