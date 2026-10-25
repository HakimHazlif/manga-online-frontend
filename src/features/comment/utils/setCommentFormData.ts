export function setCommentFormData(
  content: string | undefined = undefined,
  images: (File | null | undefined)[] = [],
): FormData {
  const formData = new FormData();
  if (content) formData.append('content', content);

  if (images.length)
    images?.forEach((file) => {
      if (file instanceof File) {
        formData.append('images', file);
      }
    });

  return formData;
}
