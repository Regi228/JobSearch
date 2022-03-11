import { createContext, useState } from 'react';
import PropTypes from 'prop-types';

export const CandidateContext = createContext();

const CandidateProvider = ({children}) => {
  const [state, setState] = useState();

  const handleChange = (value) => {
    setState(value);
  }

  return (
    <CandidateContext.Provider value={{ state, handleChange }}>
      {children}
    </CandidateContext.Provider>
  )
}

CandidateProvider.propTypes = {
  children: PropTypes.node.isRequired
}

export default CandidateProvider;