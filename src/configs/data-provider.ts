import { DataProvider, withLifecycleCallbacks } from "react-admin";
import { MEDIA_TAGS, TABLE_NAMES } from "../api/Api";
import { resourceToMethod } from "../api/method-requests";
import { UploadImages } from "../api/misc";
import { ResourceValue } from "../constants";
import { getMediaEnumType } from "../utils/getMediaEnum";

export const getDataProvider = () => {
  const provider: DataProvider<ResourceValue> = {
    getList: async (resource, params) => {
      const page = params.pagination?.page ?? 1;
      const perPage = params.pagination?.perPage ?? 25;
      const res = await resourceToMethod[resource].getList({
        _start: (page - 1) * perPage,
        _end: page * perPage,
        _sort: params.sort?.field,
        _order: params.sort?.order,
        ...params.filter,
      });
      return res.data as any;
    },

    async getOne(resource, params) {
      const res = await resourceToMethod[resource].getOne(
        params?.id?.toString(),
      );
      console.log("get one res.data", res.data);
      return { data: res.data } as any;
    },

    async getMany() {
      return { data: [] };
    },

    async create(resource, params) {
      console.log("resource", resource);
      console.log("params", params);
      const res = await resourceToMethod[resource].create(params.data as any);
      console.log("create res.data", res.data);
      return { data: res.data } as any;
    },

    async update(resource, params) {
      const res = await resourceToMethod[resource].update(
        params?.id?.toString(),
        params.data,
      );
      console.log("update res.data", res.data);
      return { data: res.data } as any;
    },

    async updateMany(resource, params) {
      const res = await resourceToMethod[resource].updateMany(
        { ids: params.ids?.join(",") },
        [params.data] as any,
      );
      console.log("update many res.data", res.data);
      return { data: res.data } as any;
    },

    async delete(resource, params) {
      const res = await resourceToMethod[resource].delete(
        params.id?.toString(),
      );
      console.log("delete res.data", res.data);
      return { data: res.data } as any;
    },

    async deleteMany(resource, params) {
      console.log("params", params);
      const res = await resourceToMethod[resource].deleteMany({
        ids: params.ids?.join(","),
      });
      console.log("delete res.data", res.data);
      return { data: params.ids };
    },

    getManyReference() {
      return { data: [] } as any;
    },
  };

  return withLifecycleCallbacks(provider as any, [
    {
      resource: TABLE_NAMES.Users,
      beforeCreate: async (params: any) => {
        // Send formdata to api and get image metadata
        const res = await UploadImages([params.data.picture.rawFile]);
        console.log("res", res);
        // Send create
        return {
          ...params,
          data: {
            ...params.data,
            picture: undefined,
            profile: {
              ...params.data?.profile,
              media: res.map((f) => ({
                type: getMediaEnumType(f.mimetype),
                url: f.url,
                tags: [MEDIA_TAGS.ProfilePicture],
              })),
            },
          },
        };
      },
      beforeUpdate: async (params: any) => {
        const newPicture =
          params.data.picture?.rawFile instanceof File
            ? params.data.picture.rawFile
            : undefined;

        // Send formdata to api and get image metadata
        if (!newPicture) {
          return params;
        }

        const res = await UploadImages([params.data.picture.rawFile]);
        console.log("res", res);
        // Send create
        return {
          ...params,
          data: {
            ...params.data,
            picture: undefined,
            profile: {
              ...params.data?.profile,
              media: res.map((f) => ({
                type: getMediaEnumType(f.mimetype),
                url: f.url,
                tags: [MEDIA_TAGS.ProfilePicture],
              })),
            },
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.Universities,
      beforeUpdate: async (params: any) => {
        const newPicture =
          params.data.picture?.rawFile instanceof File
            ? params.data.picture.rawFile
            : undefined;

        // Send formdata to api and get image metadata
        if (!newPicture) {
          return params;
        }

        const res = await UploadImages([params.data.picture.rawFile]);
        return {
          ...params,
          data: {
            ...params.data,
            picture: undefined,
            media: [
              ...params.data.media,
              ...res.map((f) => ({
                type: getMediaEnumType(f.mimetype),
                url: f.url,
                tags: [MEDIA_TAGS.General],
              })),
            ],
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.Events,
      beforeUpdate: async (params: any) => {
        const newPicture =
          params.data.picture?.rawFile instanceof File
            ? params.data.picture.rawFile
            : undefined;

        // Send formdata to api and get image metadata
        if (!newPicture) {
          return params;
        }

        const res = await UploadImages([params.data.picture.rawFile]);
        return {
          ...params,
          data: {
            ...params.data,
            picture: undefined,
            media: [
              ...params.data.media,
              ...res.map((f) => ({
                type: getMediaEnumType(f.mimetype),
                url: f.url,
                tags: [MEDIA_TAGS.General],
              })),
            ],
          },
        };
      },
    },
  ]);
};

export const dataProvider = getDataProvider();
