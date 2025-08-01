import { useGetUsers as useGetUsersService } from "../http";
import { useQueryParams } from "./useQueryParams";

const PAGE_NUMBER_QUERY_PARAM_KEY = "pageNumber";
const PAGE_SIZE_QUERY_PARAM_KEY = "pageSize";

export const useGetUsers = () => {
  const { getQueryParamByKey, setQueryParam, setQueryParams } =
    useQueryParams();

  const pageNumber = parseInt(
    getQueryParamByKey(PAGE_NUMBER_QUERY_PARAM_KEY) || "1",
  );
  const pageSize = parseInt(
    getQueryParamByKey(PAGE_SIZE_QUERY_PARAM_KEY) || "10",
  );

  const getNextPage = () => {
    setQueryParam(PAGE_NUMBER_QUERY_PARAM_KEY, `${pageNumber + 1}`);
  };

  const getPreviousPage = () => {
    setQueryParam(PAGE_NUMBER_QUERY_PARAM_KEY, `${pageNumber - 1}`);
  };

  const setPageSize = (pageSize: number) => {
    setQueryParams({
      pageNumber: "1",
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
      pageNumber: data?.pageNumber ? data.pageNumber - 1 : 1,
      pageSize: data?.pageSize ?? 10,
      totalElements: data?.totalElements ?? 0,
    },
    users: data?.content ?? [],
  };
};
