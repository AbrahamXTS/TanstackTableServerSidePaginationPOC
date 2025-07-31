import { useQuery } from "@tanstack/react-query";
import axios from "axios";

import type { GetUsersResponse } from "./responses";

export const useGetUsers = (pageNumber: number = 1, pageSize: number = 10) => {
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
    select: (getUsersResponse) => getUsersResponse.content,
  });
};
