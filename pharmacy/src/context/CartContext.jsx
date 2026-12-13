import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { calculateBill } from '../utils/calculateBill';
import { DUMMY_COUPONS } from '../data/landingData';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('medicare_plus_cart', []);
  const [savedForLater, setSavedForLater] = useLocalStorage('medicare_plus_saved', []);
  const [couponCode, setCouponCode] = useLocalStorage('medicare_plus_coupon', '');
  const [orders, setOrders] = useLocalStorage('medicare_plus_orders', []);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const addToCart = useCallback(
    (medicine, qty = 1) => {
      const quantityToAdd = Math.max(1, Number(qty) || 1);
      setItems((prev) => {
        const existing = prev.find((i) => i.id === medicine.id);
        if (existing) {
          return prev.map((i) =>
            i.id === medicine.id
              ? { ...i, quantity: Math.min(i.stock || 99, i.quantity + quantityToAdd) }
              : i
          );
        }
        return [
          ...prev,
          {
            id: medicine.id,
            name: medicine.name,
            brand: medicine.brand,
            generic: medicine.generic,
            strength: medicine.strength,
            form: medicine.form,
            packSize: medicine.packSize,
            manufacturer: medicine.manufacturer,
            price: medicine.price,
            mrp: medicine.mrp,
            discount: medicine.discount,
            gstPercent: medicine.gstPercent,
            prescriptionRequired: medicine.prescriptionRequired,
            image: medicine.image,
            batchNo: medicine.batchNo,
            expiryDate: medicine.expiryDate,
            stock: medicine.stock,
            quantity: Math.min(medicine.stock || 99, quantityToAdd),
          },
        ];
      });
    },
    [setItems]
  );

  const updateQuantity = useCallback(
    (id, newQty) => {
      if (newQty <= 0) {
        setItems((prev) => prev.filter((i) => i.id !== id));
        return;
      }
      setItems((prev) =>
        prev.map((i) =>
          i.id === id ? { ...i, quantity: Math.min(i.stock || 99, newQty) } : i
        )
      );
    },
    [setItems]
  );

  const removeFromCart = useCallback(
    (id) => {
      setItems((prev) => prev.filter((i) => i.id !== id));
    },
    [setItems]
  );

  const saveItemForLater = useCallback(
    (id) => {
      const item = items.find((i) => i.id === id);
      if (!item) return;
      setItems((prev) => prev.filter((i) => i.id !== id));
      setSavedForLater((prev) => {
        if (prev.some((s) => s.id === id)) return prev;
        return [...prev, { ...item, quantity: 1 }];
      });
    },
    [items, setItems, setSavedForLater]
  );

  const moveSavedToCart = useCallback(
    (id) => {
      const item = savedForLater.find((s) => s.id === id);
      if (!item) return;
      setSavedForLater((prev) => prev.filter((s) => s.id !== id));
      addToCart(item, 1);
    },
    [savedForLater, setSavedForLater, addToCart]
  );

  const removeSavedItem = useCallback(
    (id) => {
      setSavedForLater((prev) => prev.filter((s) => s.id !== id));
    },
    [setSavedForLater]
  );

  const applyCoupon = useCallback(
    (code) => {
      const clean = (code || '').trim().toUpperCase();
      const match = DUMMY_COUPONS.find((c) => c.code === clean);
      if (!match) {
        return { ok: false, message: 'Invalid coupon code. Try HEALTH10, WELCOME5, or FIRST50.' };
      }
      const currentSubtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
      if (currentSubtotal < match.minSubtotal) {
        return {
          ok: false,
          message: `${match.code} requires a minimum subtotal of ₹${match.minSubtotal}.`,
        };
      }
      setCouponCode(match.code);
      return { ok: true, message: `Coupon ${match.code} applied (${match.label})!` };
    },
    [items, setCouponCode]
  );

  const removeCoupon = useCallback(() => {
    setCouponCode('');
  }, [setCouponCode]);

  const clearCart = useCallback(() => {
    setItems([]);
    setCouponCode('');
  }, [setItems, setCouponCode]);

  const createOrder = useCallback(
    (orderPayload) => {
      const orderId = `MCP-${Date.now().toString().slice(-6)}`;
      const invoiceNo = `INV/${new Date().getFullYear()}/${Math.floor(10000 + Math.random() * 89999)}`;
      const txId = `TXN${Date.now().toString().slice(-8)}${Math.random()
        .toString(36)
        .substring(2, 5)
        .toUpperCase()}`;

      const newOrder = {
        orderId,
        invoiceNo,
        txId,
        createdAt: new Date().toISOString(),
        ...orderPayload,
      };

      setOrders((prev) => [newOrder, ...prev]);
      return newOrder;
    },
    [setOrders]
  );

  const getOrderById = useCallback(
    (orderId) => orders.find((o) => o.orderId === orderId) || null,
    [orders]
  );

  const bill = useMemo(() => calculateBill(items, couponCode), [items, couponCode]);

  return (
    <CartContext.Provider
      value={{
        items,
        savedForLater,
        couponCode,
        bill,
        orders,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addToCart,
        updateQuantity,
        removeFromCart,
        saveItemForLater,
        moveSavedToCart,
        removeSavedItem,
        applyCoupon,
        removeCoupon,
        clearCart,
        createOrder,
        getOrderById,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
