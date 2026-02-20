import { useCart } from '../context/CartContext';

export const useCart = () => {
  const context = useCart();
  return context;
};

export default useCart;
