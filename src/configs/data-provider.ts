import { DataProvider } from "react-admin";
import { ResourceValue } from "../constants";
import { resourceToMethod } from "../api/method-requests";

export const getDataProvider = () => {
  const provider: DataProvider<ResourceValue> = {
    getList: async (resource, params) => {
      const page = params.pagination?.page ?? 1;
      const perPage = params.pagination?.perPage ?? 25;
      console.log("params", params);
      const res = await resourceToMethod[resource].getList({
        _start: (page - 1) * perPage,
        _end: page * perPage,
        _sort: params.sort?.field,
        _order: params.sort?.order,
        ...params.filter,
      });
      console.log("get list res.data", res.data);
      return res.data as any;
    },

    async getOne(resource, params) {
      console.log("params", params);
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
      console.log("params", params);
      const res = await resourceToMethod[resource].create(params.data);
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

    deleteMany() {
      return { data: [] } as any;
    },

    getManyReference() {
      return { data: [] } as any;
    },
  };

  return provider;
};

export const dataProvider = getDataProvider();
