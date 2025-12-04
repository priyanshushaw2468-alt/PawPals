export interface Pet {
  id: string;
  name: string;
  age: string;
  breed: string;
  temperament: string;
  imageUrl: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Toy' | 'Grooming' | 'Bedding' | 'Accessory' | 'Food' | 'Training';
  benefit: string;
  price: string;
  imageUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
