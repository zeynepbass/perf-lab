import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router';

const ownNavigation = { source: 'url-filters' };

const PUBLISH_DELAY = 250;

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
  const { state } = useLocation();
  const isOwnNavigation = state?.source === ownNavigation.source;

  useEffect(() => {
    publish.current = setSearchParams;
  }, [setSearchParams]);

  useEffect(() => {
    if (isOwnNavigation || search === published.current) return;
    published.current = search;
    setFilters(read(new URLSearchParams(search)));
  }, [search, read, isOwnNavigation]);

  useEffect(() => {
    const next = write(filters);
    if (next.toString() === published.current) return;
    const timer = window.setTimeout(() => {
      published.current = next.toString();
      publish.current(next, { replace: true, state: ownNavigation });
    }, PUBLISH_DELAY);
    return () => window.clearTimeout(timer);
  }, [filters, write]);

  const changeFilters = useCallback((patch: Partial<Filters>) => {
    setFilters((current) => ({ ...current, ...patch }));
  }, []);

  return { filters, changeFilters };
}
