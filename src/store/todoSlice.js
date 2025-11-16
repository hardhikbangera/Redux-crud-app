import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'
import axios from 'axios';
const API='https://jsonplaceholder.typicode.com/posts';
export const getApi=createAsyncThunk(
        "posts/getApi",
        async()=>{
                const res=await axios.get(API);
                return res.data.slice(1,10);
        }
);
export const postApi=createAsyncThunk(
    "posts/postApi",
    async(newPost)=>{
        const res=await axios.post(API,newPost);
        return res.data;
    }

);
export const putApi=createAsyncThunk(
    "posts/putApi",
    async({id,newTitle})=>{
        const res=await axios.put(`${API}/${id}`,newTitle);
        return res.data;
    }

);
export const deleteApi=createAsyncThunk(
    "posts/deleteApi",
    async(id)=>{
        await axios.delete(`${API}/${id}`);
        return id;
    }

);
const counterSlice =createSlice({
    name:"posts",
    initialState:{posts:[],loading:false,error:null},
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(getApi.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(getApi.fulfilled,(state,action)=>{
            state.loading=false;
            state.posts=action.payload;
        })
        .addCase(getApi.rejected,(state)=>{
            state.loading=false;
            state.error="Failed to load data";
        })
        .addCase(postApi.fulfilled,(state,action)=>{
            state.posts.unshift(action.payload);
        })
        .addCase(putApi.fulfilled,(state,action)=>{
            const ind=state.posts.findIndex(x=>x.id==action.payload.id);
            if(ind!=-1){
                state.posts[ind]={...state.posts[ind],...action.payload};
            }
        })
        .addCase(deleteApi.fulfilled,(state,action)=>{
            state.posts=state.posts.filter(x=>x.id!==action.payload);
        })
        
    } 

});

export default counterSlice.reducer;