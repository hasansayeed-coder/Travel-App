
import {createSlice} from '@reduxjs/toolkit' ; 

const initialState = {
    currentUser : null , 
    error : null ,
    loading : false , 
}

const userSlice = createSlice({
    name : 'user' , 
    initialState , 
    reducers : {
        login : (state ) => {
            state.loading = true ; 
        } , 
        loginSuccess : (state , action) => {
            state.error = action.payload ; 
            state.loading = false ;
        } , 
        loginFailure : (state , action) => {
            state.error = action.payload ;
            state.loading = false ;
        } , 
        updateUserStart : (state) => {
            state.loading = true ; 
        } , 
        updateUserSuccess : (state , action) =>{
            state.currentUser = action.payload ; 
            state.loading = false ; 
            state.error = null ;
        } , 
        updateUserFailure : (state , action) => {
            state.error = action.payload ;
            state.loading = false ;
        } ,
        updatePassStart : (state) => {
            state.loading = false ;
        } , 
        updatePassSuccess : (state) => {
            state.loading = false ; 
        } , 
        updatePassFailure : (state , action) => {
            state.loading = false;
            state.error = action.payload ;
        } , 
        logoutStart : (state) => {
            state.loading = true ;
        } , 
        logoutSuccess : (state) => {
            state.currentUser = null ; 
            state.loading = false ; 
            state.error = null ;
        } , 
        logoutFailure : (state , action) => {
            state.loading = false ; 
            state.error = action.payload ;
        } , 
        deleteUserAccountStart : (state) => {
            state.loading = true ;
        } , 
        deleteUserAccountSuccess : (state) => {
            state.currentUser = null ; 
            state.loading = false ; 
            state.error = error ;
        } , 
        deleteUserAccountFailure : (state , action) => {
            state.loading = false ;
            state.error = action.payload ;
        },
    },
});

export const {
    login , loginSuccess , loginFailure , updatePassStart , updatePassFailure , updatePassSuccess , updateUserStart , updateUserSuccess , updateUserFailure , logoutStart , logoutSuccess , logoutFailure , deleteUserAccountStart , deleteUserAccountFailure , deleteUserAccountSuccess
} = userSlice.actions ;

export default userSlice.reducer ;
