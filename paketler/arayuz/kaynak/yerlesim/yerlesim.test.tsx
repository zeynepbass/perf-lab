import { render, screen } from '@testing-library/react';
import { UygulamaCercevesi } from './UygulamaCercevesi';
import { Marka } from './Marka';
import { SayfaBasligi } from './SayfaBasligi';

describe('UygulamaCercevesi', () => {
  it('diğer sürüme bağlanır ve bölge rollerini sunar', () => {
    render(
      <UygulamaCercevesi
        surum="yavas"
        kardesAdresi="/hizli/katalog"
        marka={<Marka />}
        gezinme={<a href="/catalog">Katalog</a>}
      >
        <SayfaBasligi baslik="Katalog" ozet="10.000 ürün" />
      </UygulamaCercevesi>,
    );
    expect(screen.getByRole('link', { name: 'Hızlı sürümüne geç' })).toHaveAttribute(
      'href',
      '/hizli/katalog',
    );
    expect(screen.getByRole('main')).toContainElement(screen.getByRole('heading', { level: 1 }));
    expect(screen.getByRole('link', { name: 'İçeriğe geç' })).toHaveAttribute('href', '#main');
  });
});
