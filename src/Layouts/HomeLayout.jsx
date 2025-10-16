
import { Outlet } from 'react-router';
import LatestNewa from '../Components/LatestNews/LatestNewa';
import Header from '../Header/Header';
import Navbar from '../Components/Navbar/Navbar';
import LeftSide from './LeftSide';
import RightSide from './RightSide';

const HomeLayout = () => {
    return (
        <div className='p-10 space-y-5'>
            <header>
                <Header></Header>
                <section>
                    <LatestNewa></LatestNewa>
                </section>
            </header>

            <nav>
            <Navbar></Navbar>
            </nav>
            <main className='grid grid-cols-12 max-w-11/12 mx-auto justify-around'>
                <aside className='left-nav col-span-3 items-center top-0 h-fit sticky'>
                    <LeftSide></LeftSide>
                </aside>
                <section className=' col-span-6'>
                    <Outlet></Outlet>
                </section>
                <aside className='col-span-3 items-center top-0 h-fit sticky'>
                    <RightSide> </RightSide>
                </aside>
            </main>
        </div>
    );
};

export default HomeLayout;