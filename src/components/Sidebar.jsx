import { Drawer, List, ListItemButton, ListItemText } from '@mui/material';
import { Link } from 'react-router-dom';

const drawerWidth = 230;
const appBarHeight = 64;

const Sidebar = () => {
    return (
        <Drawer
            variant='permanent'
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: {
                    width: drawerWidth,
                    top: `${appBarHeight}px`,
                    height: `calc(100% - ${appBarHeight}px)`,
                    boxSizing: 'border-box',
                },
            }}
        >
            <List>
                <ListItemButton component={Link} to='/'>
                    <ListItemText primary='Dashboard' />
                </ListItemButton>
                <ListItemButton component={Link} to='/user'>
                    <ListItemText primary='User' />
                </ListItemButton>
            </List>
        </Drawer>
    );
};

export default Sidebar;
