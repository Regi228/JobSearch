import { expertises } from './skillHierarchyMap';
import { experienceMap } from './dbFieldMapping';
const experienceValues = Object.values(experienceMap).filter(val => val !== null);

/* JOB FILTER UTILS */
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

export const defaultJobFilterState = {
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

/* CANDIDATE FILTER UTILS */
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

// Create default filter state based on filterObject
const convertedCandidateFilters = {};
Object.keys(candidateFilterObject).forEach(key => {
  convertedCandidateFilters[key] = candidateFilterObject[key][0];
});

export const defaultCandidateFilterState = {
  firstname: '',
  ...convertedCandidateFilters
};

/* UTIL FUNCTIONS */
export function buildSearchFilters(filterObject) {
  const searchFilters = [];
  Object.keys(filterObject).forEach(key => {
    if ( filterObject[key] !== 'Any' ) {
      let filterKey = key.toLowerCase();
      if ( key === 'remote' ) {
        filterKey = 'onSite';
      }
      searchFilters.push({
        key: filterKey,
        value: filterObject[key],
      });
    }
  });
  return searchFilters
}