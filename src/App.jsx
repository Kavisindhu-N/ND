import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import UserCards from './components/UserCards';
import User from './components/User';
import PrivateRoute from './PrivateRoute';

const App = () => {
    return (
        <Routes>
            <Route path='/login' element={<Login />} />

            <Route path='/' element={<PrivateRoute />}>
                <Route index element={<UserCards />} />
                <Route path='user' element={<User />} />
            </Route>
        </Routes>
    );
};

export default App;
