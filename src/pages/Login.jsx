import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, TextField, Typography, Paper, IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            navigate('/dashboard');
        }
    }, [navigate]);

    const handleLogin = () => {
        if (username && password) {
            localStorage.setItem('token', 'demo-token');
            navigate('/dashboard');
        }
    };

    return (
        <Box display='flex' justifyContent='center' alignItems='center' height='100vh'>
            <Paper elevation={3} sx={{ p: 4, width: 300 }}>
                <Typography variant='h5' mb={2}>
                    Login
                </Typography>

                <TextField fullWidth label='Username' value={username} onChange={(e) => setUsername(e.target.value)} margin='normal' />

                <TextField
                    fullWidth
                    label='Password'
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    margin='normal'
                    InputProps={{
                        endAdornment: (
                            <InputAdornment position='end'>
                                <IconButton onClick={() => setShowPassword(!showPassword)} edge='end'>
                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                </IconButton>
                            </InputAdornment>
                        ),
                    }}
                />

                <Button fullWidth variant='contained' onClick={handleLogin} sx={{ mt: 2 }}>
                    Login
                </Button>
            </Paper>
        </Box>
    );
}

export default Login;
