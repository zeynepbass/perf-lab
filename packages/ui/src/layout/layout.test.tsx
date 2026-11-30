import { render, screen } from '@testing-library/react';
import { AppFrame } from './AppFrame';
import { Brand } from './Brand';
import { PageHeader } from './PageHeader';

describe('AppFrame', () => {
  it('links to the sibling variant and exposes landmarks', () => {
    render(
      <AppFrame
        variant="naive"
        siblingHref="/optimized/catalog"
        brand={<Brand />}
        navigation={<a href="/catalog">Katalog</a>}
      >
        <PageHeader title="Katalog" summary="10.000 ürün" />
      </AppFrame>,
    );
    expect(screen.getByRole('link', { name: 'Optimized sürümüne geç' })).toHaveAttribute(
      'href',
      '/optimized/catalog',
    );
    expect(screen.getByRole('main')).toContainElement(screen.getByRole('heading', { level: 1 }));
    expect(screen.getByRole('link', { name: 'İçeriğe geç' })).toHaveAttribute('href', '#main');
  });
});
