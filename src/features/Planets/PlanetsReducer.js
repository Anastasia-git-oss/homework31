import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


const initialState = {
  planets: [],
};



export const getPlanetsAsync = createAsyncThunk(
    "planets/getPlanetsAsync",
    async () => {
        const response = await fetch("https://swapi.dev/api/planets/");

        const result = await response.json();
        return result.results;
    }
    
);



export const planetsSlice = createSlice({
    name: "planets",
    initialState,
    reducers: {
        setPlanets: (state, action) => {
            state.planets = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getPlanetsAsync.fulfilled, (state, action) => {
            state.planets = action.payload;
        });

        builder.addCase(getPlanetsAsync.rejected, (state, action) => {
            console.error("Failed to fetch planets:", action.error);
        });
    },
});


export const { setPlanets } = planetsSlice.actions;

export default planetsSlice.reducer;