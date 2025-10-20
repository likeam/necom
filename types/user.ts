export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "customer";
  createdAt: Date;
  updatedAt: Date;
}
