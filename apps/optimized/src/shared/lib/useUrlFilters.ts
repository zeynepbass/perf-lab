import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';

type FilterCodec<Filters> = {
  read: (params: URLSearchParams) => Filters;
  write: (filters: Filters) => URLSearchParams;
};

export function useUrlFilters<Filters extends object>({ read, write }: FilterCodec<Filters>) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => read(searchParams));
  const publish = useRef(setSearchParams);
  const published = useRef(searchParams.toString());
  const search = searchParams.toString();

  useEffect(() => {
    publish.current = setSearchParams;
  }, [setSearchParams]);

  useEffect(() => {
    if (search === published.current) return;
    published.current = search;
    setFilters(read(new URLSearchParams(search)));
  }, [search, read]);

  useEffect(() => {
    const next = write(filters);
    if (next.toString() === published.current) return;
    published.current = next.toString();
    publish.current(next, { replace: true });
  }, [filters, write]);

  const changeFilters = useCallback((patch: Partial<Filters>) => {
    setFilters((current) => ({ ...current, ...patch }));
  }, []);

  return { filters, changeFilters };
}
