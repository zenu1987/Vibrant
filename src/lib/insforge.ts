import { createClient } from '@insforge/sdk';

const PROJECT_CONF = {
  baseUrl: 'https://7ckp3t54.ap-southeast.insforge.app',
  anonKey: 'ik_438ed24d010a8864f489a8b66c7e7f7b',
};

export const insforge = createClient(PROJECT_CONF);

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image_url: string;
  category: string;
  size: string[];
  color: string[];
  occasion: string;
  is_sale: boolean;
  sale_price: number | null;
  created_at: string;
}
