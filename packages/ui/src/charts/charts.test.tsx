import { fireEvent, render, screen } from '@testing-library/react';
import { BarList } from './BarList';
import { Histogram } from './Histogram';
import { LineChart } from './LineChart';

const points = [
  { label: 'Oca', value: 10 },
  { label: 'Şub', value: 20 },
  { label: 'Mar', value: 15 },
];

describe('LineChart', () => {
  it('steps through points with arrow keys', () => {
    render(<LineChart points={points} formatValue={(v) => `${v} ₺`} description="Ciro" />);
    const chart = screen.getByRole('slider', { name: 'Ciro' });
    fireEvent.keyDown(chart, { key: 'ArrowRight' });
    expect(chart).toHaveAttribute('aria-valuetext', 'Şub: 20 ₺');
    fireEvent.keyDown(chart, { key: 'Escape' });
    fireEvent.blur(chart);
    expect(chart).toHaveAttribute('aria-valuetext', 'Ok tuşlarıyla gez');
  });

  it('follows the pointer', () => {
    render(<LineChart points={points} formatValue={String} description="Ciro" />);
    const plot = screen.getByRole('img');
    plot.getBoundingClientRect = () => new DOMRect(0, 0, 720, 240);
    fireEvent(plot, new MouseEvent('pointermove', { bubbles: true, clientX: 720 }));
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '2');
    fireEvent(plot, new MouseEvent('pointerout', { bubbles: true }));
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '0');
  });

  it('renders without data', () => {
    render(<LineChart points={[]} formatValue={String} description="Boş" />);
    expect(screen.getByRole('img', { name: 'Boş' })).toBeInTheDocument();
  });
});

describe('BarList and Histogram', () => {
  it('renders values', () => {
    render(
      <BarList
        data={[{ id: 'a', label: 'Ege', value: 4, detail: '4 adet' }]}
        formatValue={String}
        label="Bölge"
      />,
    );
    expect(screen.getByRole('list', { name: 'Bölge' })).toHaveTextContent('Ege4');
  });

  it('labels histogram edges', () => {
    render(
      <Histogram
        bins={[
          { from: 0, to: 10, count: 2 },
          { from: 10, to: 20, count: 4 },
        ]}
        formatEdge={String}
        label="Dağılım"
      />,
    );
    expect(screen.getByRole('figure', { name: 'Dağılım' })).toHaveTextContent('020');
  });
});
