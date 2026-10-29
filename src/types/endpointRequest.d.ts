export type EndpointRequest<U = void, O = void> = {
  url: [U] extends [void] ? string : ((args: U) => string);
  options: [O] extends [void] ? RequestInit : ((args: O) => RequestInit);
};
