// eslint-disable-next-line no-unused-vars
import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router-dom';
import CandidateContext from './services/CandidateContext';
import CompanyContext from './services/CompanyContext';
import JobContext from './services/JobContext';
import App from './App';
import './index.css';

ReactDOM.render(
  <BrowserRouter>
    <CandidateContext>
      <CompanyContext>
        <JobContext>
          <App />
        </JobContext>
      </CompanyContext>
    </CandidateContext>
  </BrowserRouter>,
  document.getElementById('root')
);
