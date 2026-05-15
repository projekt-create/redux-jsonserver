import { configureStore } from "@reduxjs/toolkit";
import CRUDReducer from "../reducer/Crudereducer";

const store = configureStore({
    reducer: {
        crud: CRUDReducer
    }
})

export default store