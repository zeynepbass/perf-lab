import { act, render } from '@testing-library/react';
import { stubIntersections } from '../../../../../tests/integration/environment';
import { useSentinel } from './useSentinel';

function Harness({ onReach }: { onReach: () => void }) {
  const ref = useSentinel(onReach);
  return <div ref={ref} />;
}

it('reports when the sentinel becomes visible', () => {
  const trigger = stubIntersections();
  const onReach = vi.fn();
  render(<Harness onReach={onReach} />);
  act(trigger);
  expect(onReach).toHaveBeenCalledOnce();
  vi.unstubAllGlobals();
});
