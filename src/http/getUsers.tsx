import { useQuery } from "@tanstack/react-query";
import axios from "axios";

import type { GetUsersRequest } from "./requests";
import type { GetUsersResponse } from "./responses";

export const useGetUsers = ({ pageNumber, pageSize }: GetUsersRequest) => {
  return useQuery({
    queryKey: ["users", pageNumber, pageSize],
    queryFn: async () => {
      const { data } = await axios.get<GetUsersResponse>(
        `http://localhost:4000/api/users`,
        {
          params: {
            pageNumber,
            pageSize,
          },
        },
      );

      return data;
    },
  });
};
