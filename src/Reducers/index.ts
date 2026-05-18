import { combineReducers } from '@reduxjs/toolkit'
import flightReducer from './flightReducer'

const rootReducer = combineReducers({
    flight: flightReducer,
})

export default rootReducer