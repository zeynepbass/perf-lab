import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { Button } from './Button';
import { CheckboxField } from './CheckboxField';
import { ErrorBoundary } from './ErrorBoundary';
import { RangeSlider } from './RangeSlider';
import { SearchField } from './SearchField';
import { SegmentedControl } from './SegmentedControl';
import { Select } from './Select';
import { Sheet } from './Sheet';
import { SkeletonGrid } from './Skeleton';
import { StateMessage } from './StateMessage';

const options = [
  { value: 'a', label: 'Birinci' },
  { value: 'b', label: 'İkinci' },
] as const;

describe('Button', () => {
  it('defaults to a non submitting button', () => {
    render(<Button>Kaydet</Button>);
    expect(screen.getByRole('button', { name: 'Kaydet' })).toHaveAttribute('type', 'button');
  });

  it('can render as a link', () => {
    render(
      <Button asChild>
        <a href="/hedef">Git</a>
      </Button>,
    );
    expect(screen.getByRole('link', { name: 'Git' })).toHaveAttribute('href', '/hedef');
  });
});

describe('form controls', () => {
  it('reports search text', async () => {
    const onValueChange = vi.fn();
    render(<SearchField label="Ara" onValueChange={onValueChange} />);
    await userEvent.type(screen.getByRole('searchbox', { name: 'Ara' }), 'x');
    expect(onValueChange).toHaveBeenCalledWith('x');
  });

  it('toggles a checkbox through its label', async () => {
    const onCheckedChange = vi.fn();
    render(
      <CheckboxField label="Stokta" hint="12" checked={false} onCheckedChange={onCheckedChange} />,
    );
    await userEvent.click(screen.getByText('Stokta'));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('switches segments and ignores deselection', async () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl label="Mod" value="a" options={options} onValueChange={onValueChange} />,
    );
    await userEvent.click(screen.getByRole('radio', { name: 'Birinci' }));
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('radio', { name: 'İkinci' }));
    expect(onValueChange).toHaveBeenCalledWith('b');
  });

  it('selects an option with the keyboard', async () => {
    const onValueChange = vi.fn();
    render(<Select label="Sırala" value="a" options={options} onValueChange={onValueChange} />);
    screen.getByRole('combobox', { name: 'Sırala' }).focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('b');
  });

  it('moves range thumbs with the keyboard', async () => {
    const onValueChange = vi.fn();
    render(
      <RangeSlider
        label="Fiyat"
        min={0}
        max={100}
        step={10}
        value={[0, 100]}
        onValueChange={onValueChange}
        formatValue={String}
      />,
    );
    screen.getByRole('slider', { name: 'Fiyat: alt sınır' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onValueChange).toHaveBeenCalledWith([10, 100]);
  });
});

describe('Sheet', () => {
  it('opens and closes', async () => {
    render(
      <Sheet title="Filtreler" trigger={<Button>Aç</Button>}>
        <p>içerik</p>
      </Sheet>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Aç' }));
    expect(screen.getByRole('dialog', { name: 'Filtreler' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Kapat' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('feedback', () => {
  it('announces errors and statuses', () => {
    render(
      <>
        <StateMessage tone="error" title="Hata" description="Olmadı" />
        <StateMessage title="Boş" description="Kayıt yok" code="404" />
        <SkeletonGrid count={2} label="Yükleniyor" className="grid" itemClassName="h-4" />
      </>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Hata');
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByRole('status', { name: 'Yükleniyor' }).children).toHaveLength(2);
  });

  it('recovers from a crash on retry', async () => {
    const handlers = { onCaughtError: () => undefined };

    function Fragile({ broken }: { broken: boolean }) {
      if (broken) throw new Error('kırıldı');
      return <p>çalışıyor</p>;
    }

    function Harness() {
      const [broken, setBroken] = useState(true);
      return (
        <>
          <button onClick={() => setBroken(false)}>onar</button>
          <ErrorBoundary>
            <Fragile broken={broken} />
          </ErrorBoundary>
        </>
      );
    }

    render(<Harness />, handlers);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'onar' }));
    await userEvent.click(screen.getByRole('button', { name: 'Yeniden dene' }));
    expect(screen.getByText('çalışıyor')).toBeInTheDocument();
  });
});
