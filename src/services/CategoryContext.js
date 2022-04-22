import { createContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { getCategories } from './API';

export const CategoryContext = createContext();

const CategoryProvider = ({children}) => {
  const [categories, setCategories] = useState([]);

  useEffect( async () => {
    const categoriesFromAPI = await getCategories();
    console.log(categoriesFromAPI);
    setCategories(categoriesFromAPI);
  }, [])
  
  console.log(categories);
  return (
    <CategoryContext.Provider value={{ categories }}>
      {children}
    </CategoryContext.Provider>
  )
}

CategoryProvider.propTypes = {
  children: PropTypes.node.isRequired
}

export default CategoryProvider;