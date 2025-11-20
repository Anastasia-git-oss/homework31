import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  vehicles: [],
};


export const getVehiclesAsync = createAsyncThunk(
    "vehicles/getVehiclesAsync",
    async () => {
        const response = await fetch("https://swapi.dev/api/vehicles/");
        const result = await response.json();
        return result.results;
    }
);



export const vehiclesSlice = createSlice({
    name: "vehicles",
    initialState,
    reducers: {
        setVehicles: (state, action) => {
            state.vehicles = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getVehiclesAsync.fulfilled, (state, action) => {
            state.vehicles = action.payload;
        });

        builder.addCase(getVehiclesAsync.rejected, (state, action) => {
            console.error("Failed to fetch vehicles:", action.error);
        });
    },
});


export const { setVehicles } = vehiclesSlice.actions;

export default vehiclesSlice.reducer;