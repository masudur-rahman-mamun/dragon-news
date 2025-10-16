import React from 'react';
import { Link } from 'react-router';

const Register = () => {

    const handleRegister = e =>{
        e.preventDefault();
        const name = e.target.name.value;
        const phone = e.target.phone.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
    }

    

    return (
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleRegister} className="fieldset">
          <label className="label">Name</label>
          <input type="text" name='name' className="input" placeholder="Name" />
          <label className="label">Phone</label>
          <input type="text" name='phone' className="input" placeholder="Phone" />
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />
          <button className="btn btn-neutral mt-4">Register</button>
        </form>
        <p>If you Register user? <Link className='text-blue-500 underline'  to={'/auth/login'}>Login Now!</Link></p>
      </div>
    </div>
  </div>
</div>
    );
};

export default Register;