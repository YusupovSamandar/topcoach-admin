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

    getManyReference(resource, params) {
      console.log("resource", resource);
      console.log("params", params);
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
      beforeUpdate: async (params) => {
        // const originalRecord = params.previousData;
        // const currentData = params.data;
        // const differences = diff(originalRecord, currentData);
        // if (!differences) {
        //   return Promise.reject("Nothing changed"); // No changes
        // }

        // const patchPayload: any = {};

        // // Define M2M fields that should only send IDs
        // const m2mIdFields = ['majors', 'degrees', 'universityTypes', 'users', 'selectedBy'];

        // differences.forEach(d => {
        //     // Basic handling: apply change to patchPayload if path doesn't involve M2M data beyond the ID list
        //     // This logic needs to be robust!
        //     const path = d.path || [];
        //     const fieldName = path[0];

        //     if (m2mIdFields.includes(fieldName)) {
        //          // If the change is within an M2M array (e.g. changing a major's name), IGNORE it for this payload.
        //          // We only care if the *list itself* changed.
        //          // A more robust check would see if the diff path is just ['majors'] or ['majors', index] indicating add/remove/reorder.
        //          // If the list of majors changed, ensure we send the ID list.
        //         if (!patchPayload[`${fieldName}Ids`]) {
        //              // Check if currentData[fieldName] exists and is an array
        //              if (Array.isArray(currentData[fieldName])) {
        //                 patchPayload[`${fieldName}Ids`] = currentData[fieldName].map(item => item.id).filter(id => !!id);
        //              } else {
        //                 patchPayload[`${fieldName}Ids`] = []; // Handle case where it might be null/undefined
        //              }
        //         }
        //     } else if (/* condition for O2M - e.g., applicationFees - if using Option A */ false && fieldName === 'applicationFees') {
        //          // If any diff occurs in applicationFees, send the whole current array
        //          if (!patchPayload.applicationFees) {
        //              patchPayload.applicationFees = currentData.applicationFees;
        //          }
        //     } else {
        //          // For simple fields, JSONB, O2O changes - apply the diff to the payload
        //          // The applyChange function from deep-diff might help build the nested structure
        //          // Or manually build:
        //          let target = patchPayload;
        //          for (let i = 0; i < path.length - 1; i++) {
        //              if (!target[path[i]]) target[path[i]] = {};
        //              target = target[path[i]];
        //          }
        //          // Use the change details (d.kind, d.lhs, d.rhs) from deep-diff
        //          if (d.kind === 'N') { // New property
        //              target[path[path.length - 1]] = d.rhs;
        //          } else if (d.kind === 'E') { // Edited property
        //              target[path[path.length - 1]] = d.rhs;
        //          } else if (d.kind === 'D') { // Deleted property - need careful handling
        //             // Maybe set to null, or backend interprets absence as no change? Check backend impl.
        //             // delete target[path[path.length - 1]]; // This might not be what PATCH expects
        //          } else if (d.kind === 'A') { // Array change - Complex! Requires specific handling based on relation type
        //             // For non-M2M/non-O2M arrays handled above, apply array diff if needed
        //             // Often better to send the whole changed array if diffing arrays gets too complex
        //             applyChange(patchPayload, currentData, d); // Use with caution, ensure backend understands
        //          }
        //     }
        // });

        //  // Ensure M2M ID arrays exist even if diff didn't explicitly catch list change (e.g., reordering might not diff well)
        //  m2mIdFields.forEach(fieldName => {
        //      if (patchPayload.hasOwnProperty(`${fieldName}Ids`)) { // Check if it was already added by diff logic
        //         // Compare original IDs vs current IDs for a definitive check
        //         const originalIds = (originalRecord[fieldName] || []).map((item: any) => item.id).sort();
        //         const currentIds = (currentData[fieldName] || []).map((item: any) => item.id).sort();
        //         if (JSON.stringify(originalIds) === JSON.stringify(currentIds)) {
        //             // If IDs haven't actually changed, remove from payload
        //             delete patchPayload[`${fieldName}Ids`];
        //         } else {
        //             // IDs changed, ensure the final list is in the payload
        //             patchPayload[`${fieldName}Ids`] = currentIds;
        //         }
        //      }
        //  });

        // if (Object.keys(patchPayload).length === 0) {
        //      console.log("Diff detected, but no changes included in PATCH payload (potentially only ignored relation data changes).");
        //      return Promise.resolve({ data: currentData });
        // }

        // console.log("Sending PATCH payload:", patchPayload);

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
      beforeCreate: async (params: any) => {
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
              ...(params.data.media ?? []),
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
      resource: TABLE_NAMES.Blogs,
      beforeUpdate: async (params: any) => {
        const newPictures = params.data.picture
          ?.filter((p: any) => p.rawFile instanceof File)
          .map((p: any) => p.rawFile);

        // Send formdata to api and get image metadata
        if (!newPictures || newPictures.length === 0) {
          return params;
        }

        const res = await UploadImages(newPictures);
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
      beforeCreate: async (params: any) => {
        const newPictures = params.data.pictures
          ?.filter((p: any) => p.rawFile instanceof File)
          .map((p: any) => p.rawFile);

        // Send formdata to api and get image metadata
        if (!newPictures || newPictures.length === 0) {
          return params;
        }

        const res = await UploadImages(newPictures);
        return {
          ...params,
          data: {
            ...params.data,
            picture: undefined,
            media: [
              ...(params.data.media ?? []),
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
      resource: TABLE_NAMES.Degrees,
      beforeUpdate: async (params) => {
        return {
          ...params,
          data: {
            ...params.data,
            // universities: undefined,
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.Majors,
      beforeUpdate: async (params) => {
        return {
          ...params,
          data: {
            ...params.data,
            // universities: undefined,
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.UniversityTypes,
      beforeUpdate: async (params) => {
        return {
          ...params,
          data: {
            ...params.data,
            // universities: undefined,
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.AcceptanceRates,
      beforeUpdate: async (params) => {
        return {
          ...params,
          data: {
            ...params.data,
            university: undefined,
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.ApplicationFees,
      beforeUpdate: async (params) => {
        return {
          ...params,
          data: {
            ...params.data,
            university: undefined,
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.Deadlines,
      beforeUpdate: async (params) => {
        return {
          ...params,
          data: {
            ...params.data,
            // university: undefined,
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.Certifications,
      beforeUpdate: async (params) => {
        return {
          ...params,
          data: {
            ...params.data,
            requiredExams: undefined,
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.Rankings,
      beforeUpdate: async (params) => {
        return {
          ...params,
          data: {
            ...params.data,
            // university: undefined,
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.Exams,
      beforeUpdate: async (params) => {
        return {
          ...params,
          data: {
            ...params.data,
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.Scholarships,
      beforeUpdate: async (params) => {
        return {
          ...params,
          data: {
            ...params.data,
            // university: undefined,
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.TuitionFees,
      beforeUpdate: async (params) => {
        return {
          ...params,
          data: {
            ...params.data,
            // university: undefined,
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.Links,
      beforeUpdate: async (params) => {
        return {
          ...params,
          data: {
            ...params.data,
            university: undefined,
          },
        };
      },
    },
    {
      resource: TABLE_NAMES.Locations,
      beforeUpdate: async (params) => {
        return {
          ...params,
          data: {
            ...params.data,
            university: undefined,
            event: undefined,
            profile: undefined,
          },
        };
      },
    },
    // * Adding order of the each form item* //
    // {
    //   resource: TABLE_NAMES.Events,
    //   beforeUpdate: async (params) => {
    //     const data = { ...params.data };

    //     // Add position to forms array
    //     if (Array.isArray(data.forms)) {
    //       data.forms = data.forms.map((form: any, index: number) => ({
    //         ...form,
    //         position: index,
    //       }));

    //       // Add position to nested arrays
    //       data.forms.forEach((form: any) => {
    //         if (Array.isArray(form.additionalForms)) {
    //           form.additionalForms = form.additionalForms.map(
    //             (addForm: any, index: number) => ({
    //               ...addForm,
    //               position: index,
    //             }),
    //           );
    //         }
    //         if (Array.isArray(form.essays)) {
    //           form.essays = form.essays.map((essay: any, index: number) => ({
    //             ...essay,
    //             position: index,
    //           }));
    //         }
    //       });
    //     }

    //     return {
    //       ...params,
    //       data,
    //     };
    //   },
    // },
  ]);
};

export const dataProvider = getDataProvider();
