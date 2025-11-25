import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);

const columns = [
    { field: 'city', headerName: 'City', width: 150 },
    { field: 'openweather_accuracy_avg', headerName: 'Openweather Accuracy Avg', width: 250 },
    { field: 'weatherbit_accuracy_avg', headerName: 'Weatherbit Accuracy Avg', width: 250 },
    { field: 'weatherapi_accuracy_avg', headerName: 'Weatherapi Accuracy Avg', width: 250 },
];

function App() {
    const [data, setData] = useState([]);

    useEffect(() => {
        getData();
    }, []);

    async function getData() {
        const { data } = await supabase
            .from("weather_data")
            .select()
            .order('date', { ascending: false })
            .limit(27);
        setData(data);
    }

    return (<Box sx={{ height: 400, width: '100%' }}>
            <DataGrid
                rows={data}
                columns={columns}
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
                // pageSizeOptions={[5]}
                // checkboxSelection
                disableRowSelectionOnClick
            />
        </Box>
    );
}

export default App;