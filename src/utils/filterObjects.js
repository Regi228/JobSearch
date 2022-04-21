import { expertises } from './skillHierarchyMap';

export const jobFilterObject = {
  'Remote': [
    'Any',
    'On-Site',
    'Remote'
  ],
  'Expertise': [
    'Any',
    ...expertises
  ]
};

export const jobStatusFilter = {
  'Job Status': [
    'Any',
    'Open',
    'Closed'
  ]
}

export const candidateFilterObject = {
  'Location': [
    'Any',
    'Remote',
    'Tulsa, OK'
  ],
  'Category': [
    'Any',
    'Finance',
    'Marketing',
    'Operations',
    'Other',
    'Sales & Biz Dev',
    'Software & Engineering'
  ],
  'Seniority': [
    'Any',
    'Early',
    'Mid',
    'Senior',
    'Executive'
  ],
  'Relocation': [
    'Any',
    'Yes',
    'No'
  ],
  'Remote Pref': [
    'Any',
    'Remote',
    'Hybrid',
    'On Site'
  ],
  'Employ Type': [
    'Any',
    'Full Time',
    'Part Time',
    'Contract'
  ],
  'US Authorized': [
    'Any',
    'Yes',
    'No'
  ],
  'Education': [
    'Any',
    'High School',
    'Associates',
    'Bachelors',
    'Masters'
  ]
};