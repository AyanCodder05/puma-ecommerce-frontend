// Mock User Data
export const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 234 567 8901",
    gender: "Male",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces",
    password: "password123"
  }
];

export const getUserById = (id) => {
  return users.find(user => user.id === id);
};

export const mockLogin = (email, password) => {
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    return { success: true, user };
  }
  return { success: false, message: "Invalid email or password" };
};
