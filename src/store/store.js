import {configureStore}  from '@reduxjs/toolkit'
import counterReducer  from './todoSlice'

const store=configureStore({
    reducer:{
        counter:counterReducer,
    },
});

export default store;