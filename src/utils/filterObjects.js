import { expertises } from './skillHierarchyMap';
import { experienceMap } from './dbFieldMapping';
const experienceValues = Object.values(experienceMap).filter(val => val !== null);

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

// Create default filter state based on filterObject
const convertedJobFilters = {};
Object.keys(jobFilterObject).forEach(key => {
  convertedJobFilters[key] = jobFilterObject[key][0];
});
export const defaultFilterState = {
  title: '',
  status: 'Active',
  ...convertedJobFilters
};

export const jobStatusFilter = {
  'Job Status': [
    'Any',
    'Open',
    'Closed'
  ]
}

export const candidateFilterObject = {
  'Category': [
    'Any',
    ...expertises
  ],
  'Experience': [
    'Any',
    ...experienceValues
  ],
  'Relocation': [
    'Any',
    'Yes',
    'No'
  ],
  'Remote Pref': [
    'Any',
    'Remote',
    'On Site'
  ],
  'US Authorized': [
    'Any',
    'Yes',
    'No'
  ]
};