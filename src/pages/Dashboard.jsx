import React from 'react';
import { Box } from '@mui/material';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { Outlet } from 'react-router-dom';

const appBarHeight = 64;

function Dashboard() {
    return (
        <>
            <Header />

            <Box display='flex' sx={{ height: '100%' }}>
                <Sidebar />

                <Box
                    component='main'
                    sx={{
                        padding: 2,
                        mt: `${appBarHeight}px`,
                        overflowY: 'auto',
                        width: '100%',
                    }}
                >
                    <Outlet />
                </Box>
            </Box>
        </>
    );
}

export default Dashboard;
