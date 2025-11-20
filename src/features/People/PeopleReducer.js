import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  people: [],
};


export const getPeopleAsync = createAsyncThunk(
    "people/getAllPeople",
    async () => {
        const response = await fetch("https://swapi.dev/api/people/");
        const result = await response.json();
        return result.results;
    }
);



export const peopleSlice = createSlice({
    name: "people",
    initialState,
    reducers: {
        setPeople: (state, action) => {
            state.people = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getPeopleAsync.fulfilled, (state, action) => {
            state.people = action.payload;
        });

        builder.addCase(getPeopleAsync.rejected, (state, action) => {
            console.error("Failed to fetch people:", action.error);
        });
    },
});


export const { setPeople } = peopleSlice.actions;

export default peopleSlice.reducer;