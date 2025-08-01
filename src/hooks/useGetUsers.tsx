import { useGetUsers as useGetUsersService } from "../http";
import { useQueryParams } from "./useQueryParams";

const PAGE_NUMBER_QUERY_PARAM_KEY = "pageNumber";
const PAGE_NUMBER_QUERY_PARAM_DEFAULT = "1";

const PAGE_SIZE_QUERY_PARAM_KEY = "pageSize";
const PAGE_SIZE_QUERY_PARAM_DEFAULT = "10";

export const useGetUsers = () => {
  const { getQueryParamByKey, setQueryParam, setQueryParams } =
    useQueryParams();

  const pageNumber = parseInt(
    getQueryParamByKey(PAGE_NUMBER_QUERY_PARAM_KEY) ||
      PAGE_NUMBER_QUERY_PARAM_DEFAULT,
  );

  const pageSize = parseInt(
    getQueryParamByKey(PAGE_SIZE_QUERY_PARAM_KEY) ||
      PAGE_SIZE_QUERY_PARAM_DEFAULT,
  );

  const getNextPage = () => {
    setQueryParam(PAGE_NUMBER_QUERY_PARAM_KEY, `${pageNumber + 1}`);
  };

  const getPreviousPage = () => {
    setQueryParam(PAGE_NUMBER_QUERY_PARAM_KEY, `${pageNumber - 1}`);
  };

  const setPageSize = (pageSize: number) => {
    setQueryParams({
      pageNumber: PAGE_NUMBER_QUERY_PARAM_DEFAULT,
      pageSize: `${pageSize}`,
    });
  };

  const { data, isPending } = useGetUsersService({
    pageNumber,
    pageSize,
  });

  return {
    isGettingUsers: isPending,
    pagination: {
      getNextPage,
      getPreviousPage,
      setPageSize,
      /** Se resta 1 debido a que Tanstack Table basa su indice en 0  */
      pageNumber: data?.pageNumber ? data.pageNumber - 1 : 1,
      pageSize: data?.pageSize ?? 10,
      totalElements: data?.totalElements ?? 0,
    },
    users: data?.content ?? [],
  };
};
