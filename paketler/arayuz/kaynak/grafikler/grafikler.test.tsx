import { fireEvent, render, screen } from '@testing-library/react';
import { CubukListesi } from './CubukListesi';
import { Dagilim } from './Dagilim';
import { CizgiGrafik } from './CizgiGrafik';

const noktalar = [
  { etiket: 'Oca', deger: 10 },
  { etiket: 'Şub', deger: 20 },
  { etiket: 'Mar', deger: 15 },
];

describe('CizgiGrafik', () => {
  it('ok tuşlarıyla noktaları gezer', () => {
    render(<CizgiGrafik noktalar={noktalar} degerBicimle={(d) => `${d} ₺`} aciklama="Ciro" />);
    const grafik = screen.getByRole('slider', { name: 'Ciro' });
    fireEvent.keyDown(grafik, { key: 'ArrowRight' });
    expect(grafik).toHaveAttribute('aria-valuetext', 'Şub: 20 ₺');
    fireEvent.keyDown(grafik, { key: 'Escape' });
    fireEvent.blur(grafik);
    expect(grafik).toHaveAttribute('aria-valuetext', 'Ok tuşlarıyla gez');
  });

  it('imleci izler', () => {
    render(<CizgiGrafik noktalar={noktalar} degerBicimle={String} aciklama="Ciro" />);
    const cizim = screen.getByRole('img');
    cizim.getBoundingClientRect = () => new DOMRect(0, 0, 720, 240);
    fireEvent(cizim, new MouseEvent('pointermove', { bubbles: true, clientX: 720 }));
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '2');
    fireEvent(cizim, new MouseEvent('pointerout', { bubbles: true }));
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '0');
  });

  it('veri olmadan çizilir', () => {
    render(<CizgiGrafik noktalar={[]} degerBicimle={String} aciklama="Boş" />);
    expect(screen.getByRole('img', { name: 'Boş' })).toBeInTheDocument();
  });
});

describe('BarList ve Histogram', () => {
  it('değerleri çizer', () => {
    render(
      <CubukListesi
        veri={[{ kimlik: 'a', etiket: 'Ege', deger: 4, ayrinti: '4 adet' }]}
        degerBicimle={String}
        etiket="Bölge"
      />,
    );
    expect(screen.getByRole('list', { name: 'Bölge' })).toHaveTextContent('Ege4');
  });

  it('histogram uçlarını etiketler', () => {
    render(
      <Dagilim
        dilimler={[
          { baslangic: 0, bitis: 10, adet: 2 },
          { baslangic: 10, bitis: 20, adet: 4 },
        ]}
        ucBicimle={String}
        etiket="Dağılım"
      />,
    );
    expect(screen.getByRole('figure', { name: 'Dağılım' })).toHaveTextContent('020');
  });
});
