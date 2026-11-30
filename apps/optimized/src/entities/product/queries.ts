import { queryOptions } from '@tanstack/react-query';
import { loadProducts } from './api';

export const productsQuery = queryOptions({ queryKey: ['products'], queryFn: loadProducts });
