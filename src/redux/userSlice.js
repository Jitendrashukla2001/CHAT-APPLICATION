import { createSlice } from "@reduxjs/toolkit";

const userSlice=createSlice({
    name:"user",
    initialState:{
     authUser:null,
     otherUsers:null,
     selectedUser:null,
    },
    reducers:{
       setAuthUser:(state,action)=>{
        state.authUser=action.payload;
       },
       getOtherUsers:(state,action)=>{
         state.otherUsers=action.payload;
       },
       setSelectedUsers:(state,action)=>{
        state.selectedUser=action.payload;
       }

    }
});
export const {setAuthUser,getOtherUsers,setSelectedUsers}=userSlice.actions;
export default userSlice.reducer;