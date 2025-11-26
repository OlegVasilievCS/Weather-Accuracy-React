import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';
import SearchBar from "./Search.jsx";

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);

const columns = [
    { field: 'city', headerName: 'City', width: 150, sortable: true },
    { field: 'openweather_accuracy_avg', headerName: 'Openweather Accuracy Avg', width: 250 },
    { field: 'weatherbit_accuracy_avg', headerName: 'Weatherbit Accuracy Avg', width: 250 },
    { field: 'weatherapi_accuracy_avg', headerName: 'Weatherapi Accuracy Avg', width: 250 },
];

function App() {
    const [data, setData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        async function getData() {
            console.log("Fetching initial data...");
            const { data: fetchedData, error } = await supabase
                .from("weather_data")
                .select()
                .order('date', { ascending: false })
                .limit(27);

            if (error) {
                console.error("Error fetching data:", error);
                return;
            }


            setData(fetchedData || []);
            setFilteredData(fetchedData || []);
        }
        getData();
    }, []);

    useEffect(() => {
        if (!searchTerm) {
            console.log("Search term cleared, displaying full data.");
            setFilteredData(data);
        } else {
            console.log(`Filtering for city: ${searchTerm}`);
            const lowerCaseSearchTerm = searchTerm.toLowerCase();

            const results = data.filter(item =>
                item.city && item.city.toLowerCase().includes(lowerCaseSearchTerm)
            );
            setFilteredData(results);
        }
    }, [searchTerm, data]);

    const handleSearch = (newSearchTerm) => {
        setSearchTerm(newSearchTerm);
    };


    return (
        <div>
            <Box sx={{ height: 400, width: '100%' }}>
                <SearchBar onSearchChange={handleSearch} />

                <DataGrid
                    rows={filteredData}
                    columns={columns}
                    getRowId={(row) => row.id || row.city}
                    initialState={{
                        sorting: {
                            sortModel: [{field: 'city', sort: 'asc'}],
                        },
                        pagination: {
                            paginationModel: {
                                pageSize: 27,
                            },
                        },
                    }}
                    disableRowSelectionOnClick
                />


            </Box>
        </div>
    );
}

export default App;