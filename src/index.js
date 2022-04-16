// eslint-disable-next-line no-unused-vars
import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router-dom';
import CandidateContext from './services/CandidateContext';
import CompanyContext from './services/CompanyContext';
import CareerContext from './services/CareerContext';
import UserContext from './services/UserContext';
import ScrollToTop from './hooks/scrollToTop';
import App from './App';
import './index.css';

ReactDOM.render(
  <BrowserRouter>
    <CandidateContext>
      <CompanyContext>
        <CareerContext>
          <UserContext>
            <ScrollToTop />
            <App />
          </UserContext>
        </CareerContext>
      </CompanyContext>
    </CandidateContext>
  </BrowserRouter>,
  document.getElementById('root')
);
