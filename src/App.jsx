import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import User from './components/User';
import PrivateRoute from './PrivateRoute';
import About from './components/About';

function App() {
    return (
        <Routes>
            <Route path='/' element={<Login />} />

            <Route
                path='/dashboard'
                element={
                    <PrivateRoute>
                        <Dashboard />
                    </PrivateRoute>
                }
            >
                {/* <Route index element={<User />} /> */}
                <Route path='user' element={<User />} />
                <Route path='about' element={<About />} />
            </Route>
        </Routes>
    );
}

export default App;
