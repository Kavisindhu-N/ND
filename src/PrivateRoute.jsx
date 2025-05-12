import React from 'react';
import Layout from './pages/Layout';
import { Navigate } from 'react-router-dom';

const PrivateRoute = () => {
    const token = localStorage.getItem('token');
    return token ? <Layout /> : <Navigate to='/login' />;
};

export default PrivateRoute;
