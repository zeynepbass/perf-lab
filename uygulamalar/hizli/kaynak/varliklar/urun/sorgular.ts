import { queryOptions } from '@tanstack/react-query';
import { urunleriYukle } from './api';

export const urunlerSorgusu = queryOptions({ queryKey: ['urunler'], queryFn: urunleriYukle });
