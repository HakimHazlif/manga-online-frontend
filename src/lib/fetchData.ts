import {
  DeleteRequest,
  GetRequest,
  PatchRequest,
  PostRequest,
} from './api/fetcher';

const getRequest = new GetRequest();
const postRequest = new PostRequest();
const patchRequest = new PatchRequest();
const deleteRequest = new DeleteRequest();

export { getRequest, patchRequest, postRequest, deleteRequest };

// TODO: remove this file
