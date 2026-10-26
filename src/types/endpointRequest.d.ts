export type EndpointRequest<U = void, O = void> = {
  url: string | ((args: U) => string);
  options: RequestInit | ((args: O) => RequestInit);
};
