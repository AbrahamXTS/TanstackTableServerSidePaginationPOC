import { useSearchParams } from "react-router-dom";

export const useQueryParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const getQueryParamByKey = (key: string): string => {
    return searchParams.get(key) || "";
  };

  const setQueryParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    setSearchParams(params, { replace: true });
  };

  const setQueryParams = (updates: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      params.set(key, value);
    }
    setSearchParams(params, { replace: true });
  };

  const removeQueryParamByKey = (key: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(key);
    setSearchParams(params, { replace: true });
  };

  const allQueryParams = Object.fromEntries(searchParams);

  return {
    allQueryParams,
    getQueryParamByKey,
    setQueryParam,
    setQueryParams,
    removeQueryParamByKey,
  };
};
