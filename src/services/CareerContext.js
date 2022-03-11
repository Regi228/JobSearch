import { createContext, useState } from 'react';
import PropTypes from 'prop-types';

export const CareerContext = createContext();

const CareerProvider = ({children}) => {
  const [state, setState] = useState();

  const handleChange = (value) => {
    setState(value);
  }

  return (
    <CareerContext.Provider value={{ state, handleChange }}>
      {children}
    </CareerContext.Provider>
  )
}

CareerProvider.propTypes = {
  children: PropTypes.node.isRequired
}

export default CareerProvider;