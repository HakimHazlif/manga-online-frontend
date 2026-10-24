import { isLoggedIn } from '@/store/slices/user.slice';
import { useAppSelector } from './globalState.hook';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { MetadataType } from '@/types/Metadata';

export function useUserList<T, C, M>({
  itemId,
  cacheKeys,
  getOne,
  getList,
  getCount,
  addToList,
  updateItem,
  removeFromList,
  errorMessages = {},
  fulfilledMessages = {},
}: {
  getOne?: () => Promise<T>;
  getList?: () => Promise<{ data: T[]; pagination: MetadataType }>;
  getCount?: () => Promise<C>;
  addToList?: (variables: { id: string }) => Promise<T>;
  updateItem?: (variables: { id: string } & M) => Promise<T>;
  removeFromList?: (variables: { id: string }) => Promise<object>;
  itemId: string;
  cacheKeys: string[];
  errorMessages?: {
    getOne?: string;
    getList?: string;
    update?: string;
    add?: string;
    remove?: string;
  };
  fulfilledMessages?: {
    getOne?: string;
    getList?: string;
    update?: string;
    add?: string;
    remove?: string;
  };
}) {
  const isLoggedUser = useAppSelector(isLoggedIn);
  const queryClient = useQueryClient();

  const listKey = cacheKeys;
  const oneKey = (id: string) => [...cacheKeys, id];
  const countKey = (id: string) => [...cacheKeys, 'count', id];

  const onSuccess = (
    variables: { id: string },
    message: string,
    { action }: { action: 'remove' | 'update' | 'add' },
  ) => {
    queryClient[action === 'remove' ? 'removeQueries' : 'invalidateQueries']({
      queryKey: oneKey(variables.id),
    });

    if (action !== 'update')
      queryClient.invalidateQueries({
        queryKey: countKey(variables.id),
      });

    toast.success(message);
  };

  const onError = (error: unknown, message: string) => {
    // If it's a native Error
    if (error instanceof Error) {
      message = error.message || message;
    }
    toast.error(message);
  };

  const useOne = getOne
    ? () =>
        useQuery({
          queryKey: oneKey(itemId),
          queryFn: async () => {
            return await getOne();
          },
          enabled: !!itemId && isLoggedUser,
          retry: 1,
        })
    : undefined;

  const useList = getList
    ? () =>
        useQuery({
          queryKey: listKey,
          queryFn: async () => {
            return await getList();
          },
          enabled: isLoggedUser,
          retry: 1,
        })
    : undefined;

  const useCount = getCount
    ? () =>
        useQuery({
          queryKey: countKey(itemId),
          queryFn: async () => {
            return await getCount();
          },
          enabled: !!itemId,
        })
    : undefined;

  const useAdd = addToList
    ? () =>
        useMutation({
          mutationFn: addToList,
          onSuccess: (_, variables) => {
            onSuccess(
              variables,
              fulfilledMessages.add || 'تمت عملية الإضافة بنجاح',
              {
                action: 'add',
              },
            );
          },
          onError: (error: unknown) => {
            onError(error, errorMessages.add || 'عملية الإضافة فشلت');
          },
        })
    : undefined;

  const useRemove = removeFromList
    ? () =>
        useMutation({
          mutationFn: removeFromList,
          onSuccess: (_, variables) => {
            onSuccess(
              variables,
              fulfilledMessages.remove || 'تمت عملية الإزالة بنجاح',
              {
                action: 'remove',
              },
            );
          },
          onError: (error: unknown) => {
            onError(error, errorMessages.remove || 'عملية الإزالة فشلت');
          },
        })
    : undefined;

  const useUpdate = updateItem
    ? () =>
        useMutation<T, Error, { id: string } & M>({
          mutationFn: updateItem,
          onSuccess: (_, variables) => {
            onSuccess(
              variables,
              fulfilledMessages.update || 'تمت عملية التعديل بنجاح',
              {
                action: 'update',
              },
            );
          },
          onError: (error: unknown) => {
            onError(error, errorMessages.update || 'عملية التعديل فشلت');
          },
        })
    : undefined;

  return {
    useOne,
    useList,
    useAdd,
    useRemove,
    useUpdate,
    useCount,
  };
}
