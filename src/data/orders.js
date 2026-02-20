// Mock Orders Data
// All prices converted to INR (1 USD = 90.81 INR)
export const orders = [
  {
    id: "ORD-001",
    date: "2024-01-15",
    deliveryDate: "2024-01-20",
    status: "Delivered",
    products: [
      {
        productId: 1,
        title: "PUMA RS-X³ Puzzle",
        price: 13620,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop"
      }
    ],
    total: 13620,
    paymentMethod: "Credit Card"
  },
  {
    id: "ORD-002",
    date: "2024-01-18",
    deliveryDate: "2024-01-23",
    status: "Shipped",
    products: [
      {
        productId: 5,
        title: "PUMA Cali Sport",
        price: 9989,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=500&h=500&fit=crop"
      },
      {
        productId: 7,
        title: "PUMA Backpack Classic",
        price: 4540,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop"
      }
    ],
    total: 14529,
    paymentMethod: "PayPal"
  },
  {
    id: "ORD-003",
    date: "2024-01-20",
    deliveryDate: "2024-01-25",
    status: "Processing",
    products: [
      {
        productId: 16,
        title: "PUMA MB.01",
        price: 14529,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=500&h=500&fit=crop"
      }
    ],
    total: 14529,
    paymentMethod: "Credit Card"
  },
  {
    id: "ORD-004",
    date: "2024-01-22",
    deliveryDate: "2024-01-27",
    status: "Placed",
    products: [
      {
        productId: 15,
        title: "PUMA Mayze",
        price: 9080,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=500&h=500&fit=crop"
      }
    ],
    total: 9080,
    paymentMethod: "Cash on Delivery"
  }
];

export const getOrderById = (id) => {
  return orders.find(order => order.id === id);
};

export const getOrdersByUser = (userId) => {
  return orders;
};

export const getOrderStatuses = () => {
  return ["Placed", "Processed", "Shipped", "Delivered"];
};
