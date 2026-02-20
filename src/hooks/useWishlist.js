import { useCart } from '../context/CartContext';

export const useWishlist = () => {
  const context = useCart();
  return {
    wishlist: context.wishlist,
    toggleWishlist: context.toggleWishlist,
    isInWishlist: context.isInWishlist,
    removeFromWishlist: context.removeFromWishlist
  };
};

export default useWishlist;
