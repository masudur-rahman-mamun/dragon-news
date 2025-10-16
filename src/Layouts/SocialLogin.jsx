import { FaGithub } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

const SocialLogin = () => {
    return (
        <div className='space-y-3'>
            <h2 className='font-semibold flex justify-center'>Login With</h2>
            <div className='space-y-3 grid grid-cols-1 justify-center '>
                <button className="btn bg-white text-red-500 border-black hover:bg-red-500 hover:text-white">
                    <FcGoogle></FcGoogle>
                    Login with Google
                </button>
                <button className="btn bg-white border-black text-black -500 hover:bg-black hover:text-white">
                    <FaGithub></FaGithub>
                    Login with GitHub
                </button>


            </div>
        </div>
    );
};

export default SocialLogin;