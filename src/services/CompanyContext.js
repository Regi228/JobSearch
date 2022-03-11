import { createContext, useState } from 'react';
import PropTypes from 'prop-types';

export const CompanyContext = createContext();

const CompanyProvider = ({children}) => {
  const [state, setState] = useState();

  const handleChange = (value) => {
    setState(value);
  }

  return (
    <CompanyContext.Provider value={{ state, handleChange }}>
      {children}
    </CompanyContext.Provider>
  )
}

CompanyProvider.propTypes = {
  children: PropTypes.node.isRequired
}

export default CompanyProvider;