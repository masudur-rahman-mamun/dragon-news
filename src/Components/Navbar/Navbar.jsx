
import { NavLink } from 'react-router';
import user from '../../assets/user.png';

const Navbar = () => {
    return (
        <div className='flex justify-between max-w-11/12 m-auto'>
            <div></div>
            <div className='space-x-2'> 
                <NavLink to={'/'}>Home</NavLink>
                <NavLink to={'/'}>Career</NavLink>
                <NavLink to={'/'}>About</NavLink></div>
            <div className='flex space-x-3'>
                <img src={user} alt="" />
                <NavLink to={'/auth/login'} className='btn'>Login</NavLink>
            </div>

        </div>
    );
};

export default Navbar;