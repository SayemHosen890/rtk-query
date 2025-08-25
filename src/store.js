import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { jsonApi } from "./jsonPlaceholder/jsonApi";

export const store = configureStore({
  reducer: {
    [jsonApi.reducerPath]: jsonApi.reducer,
  },
  middleware: (getMiddleware) => getMiddleware().concat(jsonApi.middleware),
});

setupListeners(store.dispatch);
