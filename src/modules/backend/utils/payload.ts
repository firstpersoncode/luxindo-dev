import axios from 'axios';
import qs from 'qs';

export const payload = {
  find: async ({ collection, ...options }: any) => {
    const search = qs.stringify(
      {
        ...options,
      },
      { addQueryPrefix: true }
    );

    const { data } = await axios.get(
      `${process.env.NEXT_PUBLIC_BACKEND_APP_URL}/api/${collection}${search}`
    );
    return data;
  },
  findGlobal: async ({ slug, ...options }: any) => {
    const search = qs.stringify(
      {
        ...options,
      },
      { addQueryPrefix: true }
    );

    const { data } = await axios.get(
      `${process.env.NEXT_PUBLIC_BACKEND_APP_URL}/api/globals/${slug}${search}`
    );
    return data;
  },
};
