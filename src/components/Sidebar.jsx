import React from 'react';
import { Drawer, List, ListItemButton, ListItemText } from '@mui/material';
import { Link } from 'react-router-dom';

const drawerWidth = 240;
const appBarHeight = 64;

function Sidebar() {
    return (
        <Drawer
            variant='permanent'
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: {
                    width: drawerWidth,
                    top: `${appBarHeight}px`, // offset below AppBar
                    height: `calc(100% - ${appBarHeight}px)`,
                    boxSizing: 'border-box',
                },
            }}
        >
            <List>
                <ListItemButton component={Link} to='/dashboard/user'>
                    <ListItemText primary='User' />
                </ListItemButton>
                <ListItemButton component={Link} to='/dashboard/about'>
                    <ListItemText primary='About' />
                </ListItemButton>
            </List>
        </Drawer>
    );
}

export default Sidebar;
