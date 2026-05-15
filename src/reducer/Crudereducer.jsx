import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const API = 'http://localhost:3001/users'

const initialState = {
    data: [],
    isLoading: false,
    isError: null,
    getError: false,
    postError: false,
    deleteError: false,
    user: []
};

export const GetDatareducer = createAsyncThunk(
    'getdata',
    async () => {
        try{
            const res = await axios.get(API)
            return res.data
        }
        catch(err){
            console.log('get error message'+err)
            return getSuccess = true
        }
    }
)

export const PostDataReducer = createAsyncThunk(
    'postdata',
    async (data) => {
        try{
            const res = await axios.post(API, data)
            return res.data
        }
        catch(err){
            console.log('post error message' + err)
            return postSuccess = true
        }
    }
)

export const DeletDatareducer = createAsyncThunk(
    'deletedata',
    async (id) => {
        try{
            const res = await axios.delete(`${API}/${id}`)
            return res.data
        }
        catch(err){
            console.log('delete error message' + err)
            return deleteSuccess = true
        }
    }
)

export const EditDatareducer = createAsyncThunk(
    'editdata',
    async (data) => {
        try{
            const res = await axios.put(`${API}/${data.id}`, data)
            return res.data
        }
        catch(err){
            console.log('edit error message' + err)
            return editSuccess = true
        }
    }
)

export const GetUserDatareducer = createAsyncThunk(
    'getuserdata',
    async (id) => {
        try{
            const res = await axios.get(`${API}/${id}`)
            return res.data
        }
        catch(err){
            console.log('get user error message' + err)
            return getUserSuccess = true
        }
    }
)

const CRUDReducer = createSlice({
    name: 'CRUDReducer',
    initialState,
    extraReducers: (builder) => {
        // get cases
        builder.addCase(GetDatareducer.pending, (state) => {
            state.isLoading = true,
            state.isError = null
        })
        builder.addCase(GetDatareducer.fulfilled, (state, action) => {
            state.isLoading = false,
            state.data = action.payload
        })
        builder.addCase(GetDatareducer.rejected, (state, action) => {
            state.isLoading = false,
            state.isError = action.error.message
        })

        // post cases
        builder.addCase(PostDataReducer.pending, (state) => {
            state.isLoading = true,
            state.isError = null
        })
        builder.addCase(PostDataReducer.fulfilled, (state, action) => {
            state.isLoading = false,
            state.data.push(action.payload)
        })
        builder.addCase(PostDataReducer.rejected, (state, action) => {
            state.isLoading = false,
            state.isError = action.error.message
        })

        // delete cases
        builder.addCase(DeletDatareducer.pending, (state) => {
            state.isLoading = true,
            state.isError = null
        })
        builder.addCase(DeletDatareducer.fulfilled, (state, action) => {
            state.isLoading = false,
            state.data = action.payload
        })
        builder.addCase(DeletDatareducer.rejected, (state, action) => {
            state.isLoading = false,
            state.isError = action.error.message
        })

        // edit cases
        builder.addCase(EditDatareducer.pending, (state) => {
            state.isLoading = true,
            state.isError = null
        })
        builder.addCase(EditDatareducer.fulfilled, (state, action) => {
            state.isLoading = false,
            state.data = action.payload
        })
        builder.addCase(EditDatareducer.rejected, (state, action) => {
            state.isLoading = false,
            state.isError = action.error.message
        })

        // get user cases
        builder.addCase(GetUserDatareducer.pending, (state) => {
            state.isLoading = true,
            state.isError = null
        })
        builder.addCase(GetUserDatareducer.fulfilled, (state, action) => {
            state.isLoading = false,
            state.user = action.payload
        })
        builder.addCase(GetUserDatareducer.rejected, (state, action) => {
            state.isLoading = false,
            state.isError = action.error.message
        })
    }
})

export default CRUDReducer.reducer