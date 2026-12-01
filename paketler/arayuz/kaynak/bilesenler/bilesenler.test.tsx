import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { Dugme } from './Dugme';
import { OnayAlani } from './OnayAlani';
import { HataSiniri } from './HataSiniri';
import { AralikKaydirici } from './AralikKaydirici';
import { AramaAlani } from './AramaAlani';
import { BolumluDenetim } from './BolumluDenetim';
import { Secim } from './Secim';
import { YanPanel } from './YanPanel';
import { IskeletIzgara } from './Iskelet';
import { DurumIletisi } from './DurumIletisi';

const secenekler = [
  { deger: 'a', etiket: 'Birinci' },
  { deger: 'b', etiket: 'İkinci' },
] as const;

describe('Dugme', () => {
  it('varsayılan olarak form göndermez', () => {
    render(<Dugme>Kaydet</Dugme>);
    expect(screen.getByRole('button', { name: 'Kaydet' })).toHaveAttribute('type', 'button');
  });

  it('bağlantı olarak çizilebilir', () => {
    render(
      <Dugme asChild>
        <a href="/hedef">Git</a>
      </Dugme>,
    );
    expect(screen.getByRole('link', { name: 'Git' })).toHaveAttribute('href', '/hedef');
  });
});

describe('form kontrolleri', () => {
  it('arama metnini bildirir', async () => {
    const onValueChange = vi.fn();
    render(<AramaAlani etiket="Ara" onValueChange={onValueChange} />);
    await userEvent.type(screen.getByRole('searchbox', { name: 'Ara' }), 'x');
    expect(onValueChange).toHaveBeenCalledWith('x');
  });

  it('onay kutusunu etiketinden değiştirir', async () => {
    const onCheckedChange = vi.fn();
    render(
      <OnayAlani etiket="Stokta" ipucu="12" isaretli={false} onCheckedChange={onCheckedChange} />,
    );
    await userEvent.click(screen.getByText('Stokta'));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('bölüm değiştirir, seçim kaldırmayı yok sayar', async () => {
    const onValueChange = vi.fn();
    render(
      <BolumluDenetim
        etiket="Mod"
        deger="a"
        secenekler={secenekler}
        onValueChange={onValueChange}
      />,
    );
    await userEvent.click(screen.getByRole('radio', { name: 'Birinci' }));
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('radio', { name: 'İkinci' }));
    expect(onValueChange).toHaveBeenCalledWith('b');
  });

  it('klavyeyle seçenek seçer', async () => {
    const onValueChange = vi.fn();
    render(
      <Secim etiket="Sırala" deger="a" secenekler={secenekler} onValueChange={onValueChange} />,
    );
    screen.getByRole('combobox', { name: 'Sırala' }).focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('b');
  });

  it('aralık tutamaçlarını klavyeyle taşır', async () => {
    const onValueChange = vi.fn();
    render(
      <AralikKaydirici
        etiket="Fiyat"
        enAz={0}
        enCok={100}
        adim={10}
        deger={[0, 100]}
        onValueChange={onValueChange}
        degerBicimle={String}
      />,
    );
    screen.getByRole('slider', { name: 'Fiyat: alt sınır' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onValueChange).toHaveBeenCalledWith([10, 100]);
  });
});

describe('YanPanel', () => {
  it('açılır ve kapanır', async () => {
    render(
      <YanPanel baslik="Filtreler" tetikleyici={<Dugme>Aç</Dugme>}>
        <p>içerik</p>
      </YanPanel>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Aç' }));
    expect(screen.getByRole('dialog', { name: 'Filtreler' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Kapat' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('geri bildirim', () => {
  it('hata ve durumları duyurur', () => {
    render(
      <>
        <DurumIletisi ton="hata" baslik="Hata" aciklama="Olmadı" />
        <DurumIletisi baslik="Boş" aciklama="Kayıt yok" kod="404" />
        <IskeletIzgara adet={2} etiket="Yükleniyor" className="grid" ogeSinifi="h-4" />
      </>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Hata');
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByRole('status', { name: 'Yükleniyor' }).children).toHaveLength(2);
  });

  it('çökmeden yeniden denemeyle kurtulur', async () => {
    const isleyiciler = { onCaughtError: () => undefined };

    function Kirilgan({ bozuk }: { bozuk: boolean }) {
      if (bozuk) throw new Error('kırıldı');
      return <p>çalışıyor</p>;
    }

    function Duzenek() {
      const [bozuk, bozuguAyarla] = useState(true);
      return (
        <>
          <button onClick={() => bozuguAyarla(false)}>onar</button>
          <HataSiniri>
            <Kirilgan bozuk={bozuk} />
          </HataSiniri>
        </>
      );
    }

    render(<Duzenek />, isleyiciler);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'onar' }));
    await userEvent.click(screen.getByRole('button', { name: 'Yeniden dene' }));
    expect(screen.getByText('çalışıyor')).toBeInTheDocument();
  });
});
