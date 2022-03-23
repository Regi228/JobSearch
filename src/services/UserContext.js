import { createContext, useState } from 'react';
import PropTypes from 'prop-types';

const mockUserData = {
  id: '5b937c8b-b611-4748-9d84-b001eae5e535',
  firstname: 'Gage',
  lastname: 'Eide',
  email: 'gage@aerovision.io',
  password: 'password',
  type: 'candidate',
  city: 'Saint Paul',
  state: 'Minnesota',
  title: 'Software Engineer'
}

export const UserContext = createContext();

const UserProvider = ({children}) => {
  const [userData, setUserData] = useState(mockUserData);

  const handleUserChange = (userObj) => {
    setUserData(userObj);
  }

  const handlePropertyChange = (key, value) => {
    setUserData({ ...userData, [key]: value });
  }

  return (
    <UserContext.Provider value={{ userData, handleUserChange, handlePropertyChange }}>
      {children}
    </UserContext.Provider>
  )
}

UserProvider.propTypes = {
  children: PropTypes.node.isRequired
}

export default UserProvider;