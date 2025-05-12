import { useEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, TextField, IconButton, CircularProgress } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import UserModal from './UserModal';

const User = () => {
    const [tableData, setTableData] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedRow, setSelectedRow] = useState(null);
    const [openModal, setOpenModal] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((data) => data.json())
            .then((data) => {
                setTableData(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
            });
    }, []);

    const handleSearch = (e) => setSearch(e.target.value.toLowerCase());

    const filteredData = tableData.filter(
        (row) =>
            row.name.toLowerCase().includes(search) ||
            row.username.toLowerCase().includes(search) ||
            row.email.toLowerCase().includes(search) ||
            row.address.street.toLowerCase().includes(search)
    );

    const columns = [
        { field: 'id', headerName: 'ID', width: 70 },
        { field: 'name', headerName: 'Name', width: 200 },
        { field: 'username', headerName: 'Username', width: 200 },
        { field: 'email', headerName: 'Email', width: 300 },
        {
            field: 'address',
            headerName: 'Address',
            width: 200,
            valueGetter: (_, row) => row?.address?.street || '',
        },
        {
            field: 'view',
            headerName: 'View',
            width: 80,
            renderCell: (params) => (
                <IconButton
                    color='primary'
                    onClick={() => {
                        setSelectedRow(params.row);
                        setOpenModal(true);
                    }}
                >
                    <VisibilityIcon />
                </IconButton>
            ),
        },
    ];

    return loading ? (
        <Box
            sx={{
                width: '100%',
                height: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <CircularProgress />
        </Box>
    ) : (
        <Box>
            <TextField
                label='Search'
                placeholder='Search by name, username, email or address'
                variant='outlined'
                onChange={handleSearch}
                sx={{ mb: 2, width: '100%' }}
                size='small'
            />
            <DataGrid
                rows={search ? filteredData : tableData}
                columns={columns}
                getRowId={(row) => row.id}
                pagination
                pageSizeOptions={[5, 10]}
                initialState={{
                    pagination: { paginationModel: { pageSize: 5, page: 0 } },
                }}
            />

            <UserModal open={openModal} handleClose={() => setOpenModal(false)} user={selectedRow} />
        </Box>
    );
};

export default User;
