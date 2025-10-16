import { use } from 'react';
import { NavLink } from 'react-router';
    const categoryPromise = fetch('/public/categories.json').then((res) => res.json());
const Categories = () => {

    const categories = use(categoryPromise);

    
    return (
        <div className='grid grid-cols-1 mt-5 gap-3'>
            <div>
                <h2 className='font-medium justify-center'>All Categories</h2>
            </div>
        {
            categories.map(category => <NavLink
                className='btn flex justify-start bg-base-100 border-0 hover:bg-base-200' 
                key={category.id}
                to={`/category/${category.id}`}
                > {category.name}</NavLink>)
        }
        </div>
    );
};

export default Categories;