// eslint-disable-next-line no-unused-vars
import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router-dom';
import CandidateContext from './services/CandidateContext';
import CareerContext from './services/CareerContext';
import CategoryContext from './services/CategoryContext';
import ScrollToTop from './hooks/scrollToTop';
import App from './App';
import './index.css';

ReactDOM.render(
  <BrowserRouter>
    <CandidateContext>
      <CareerContext>
        <CategoryContext>
          <ScrollToTop />
          <App />
        </CategoryContext>
      </CareerContext>
    </CandidateContext>
  </BrowserRouter>,
  document.getElementById('root')
);
