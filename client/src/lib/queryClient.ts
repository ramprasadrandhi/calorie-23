import { QueryClient, QueryFunction } from "@tanstack/react-query";

async function throwError(response: Response) {
  let errorMessage = `Request failed with status ${response.status}`;
  try {
    const errorData = await response.json();
    errorMessage = errorData.message || errorMessage;
  } catch {
    // If response is not JSON, use default message
  }
  throw new Error(errorMessage);
}

const defaultQueryFn: QueryFunction = async ({ queryKey }) => {
  const response = await fetch(queryKey[0] as string);

  if (!response.ok) {
    await throwError(response);
  }

  return response.json();
};

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: defaultQueryFn,
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

export async function apiRequest(
  url: string,
  options?: RequestInit
): Promise<Response> {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    await throwError(response);
  }

  return response;
}
