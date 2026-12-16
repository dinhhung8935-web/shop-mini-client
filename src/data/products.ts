
export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  description?: string;
  categoryId?: number;
};

export const products: Product[] = [
  { 
    id: 1, 
    name: "iPhone 15 Pro Max 256GB", 
    price: 34990000, 
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15-pro-max_3.png", 
    category: "Apple", 
    stock: 10 
  },
  { 
    id: 2, 
    name: "Samsung Galaxy S24 Ultra", 
    price: 31990000, 
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-s24-ultra_1.png", 
    category: "Samsung", 
    stock: 5 
  },
  { 
    id: 3, 
    name: "Xiaomi 14 Ultra", 
    price: 28990000, 
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-14-ultra_2.png", 
    category: "Xiaomi", 
    stock: 0 
  },
  { 
    id: 4, 
    name: "OPPO Find X7 Ultra", 
    price: 26990000, 
    image: "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?q=80&w=600&auto=format&fit=crop",
    category: "OPPO", 
    stock: 8 
  },
  { 
    id: 5, 
    name: "Google Pixel 8 Pro", 
    price: 24990000, 
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/g/o/google-pixel-8-pro_1.png", 
    category: "Google", 
    stock: 15 
  },
  { 
    id: 6, 
    name: "Sony Xperia 1 V", 
    price: 29990000, 
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/o/sony-xperia-1-v_1.png", 
    category: "Sony", 
    stock: 3 
  },
  { 
    id: 7, 
    name: "ASUS ROG Phone 8 Pro", 
    price: 25990000, 
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?q=80&w=600&auto=format&fit=crop",
    category: "ASUS", 
    stock: 0 
  },
  { 
    id: 8, 
    name: "Nothing Phone (2)", 
    price: 15990000, 
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/n/o/nothing-phone-2_1.png", 
    category: "Nothing", 
    stock: 20 
  },
];