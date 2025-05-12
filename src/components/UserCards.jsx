import { Typography, Grid, Card, CardActions, Button, CardContent, CircularProgress, Box } from '@mui/material';
import { useEffect, useState } from 'react';

const UserCards = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                const data = await response.json();
                setData(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);

    return (
        <>
            <Grid container spacing={2}>
                {loading ? (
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
                    data.map((item) => (
                        <Grid key={item.id}>
                            <Card sx={{ width: 250 }}>
                                <CardContent>
                                    <Typography variant='h5' component='div' noWrap>
                                        {item.name}
                                    </Typography>

                                    <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>{item.username}</Typography>

                                    <Typography variant='body2'>{item.email}</Typography>
                                </CardContent>

                                <CardActions>
                                    <Button size='small'>{item.website}</Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))
                )}
            </Grid>
        </>
    );
};

export default UserCards;
