  import createAxiosInstance from './httpInterceptor';

  interface ApiUrls {
    VITE_APP_DEV_API_BASE_URL?: string;
  }

  const createApiSidebarInstance = (apiUrls: ApiUrls) => {
    if (
      !apiUrls?.VITE_APP_DEV_API_BASE_URL

    ) {
      throw new Error(
        'Some of the required URLs are not defined in the browser environment variables.'
      );
    }

    const {
      VITE_APP_DEV_API_BASE_URL: apiPicadellyUrl,
    } = apiUrls;

    return {
      apiPicadelly: createAxiosInstance(apiPicadellyUrl),
    };
  };

  export const { apiPicadelly } = createApiSidebarInstance(import.meta.env as ApiUrls);
