import { useEffect, useState } from 'react';

type RemoteData<Data> =
  | { status: 'loading'; data: null }
  | { status: 'error'; data: null }
  | { status: 'ready'; data: Data };

export function useRemoteData<Data>(load: () => Promise<Data>) {
  const [state, setState] = useState<RemoteData<Data>>({ status: 'loading', data: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setState((current) =>
      current.status === 'ready' ? current : { status: 'loading', data: null },
    );
    load().then(
      (data) => active && setState({ status: 'ready', data }),
      () => active && setState({ status: 'error', data: null }),
    );
    return () => {
      active = false;
    };
  }, [load, attempt]);

  return { ...state, retry: () => setAttempt(attempt + 1) };
}
