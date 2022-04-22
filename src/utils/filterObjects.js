import { experienceMap } from './dbFieldMapping';
const experienceOptions = [];
Object.entries(experienceMap).forEach(([key, value]) => {
  if ( value ) {
    experienceOptions.push({
      id: key,
      name: value,
    });
  }
});
const expertises = JSON.parse(localStorage.getItem('categories')) || [];

/* JOB FILTER UTILS */
export const jobFilterObject = {
  'Remote': [
    {
      id: 'Any',
      name: 'Any'
    },
    {
      id: 'On-Site',
      name: 'On-Site'
    },
    {
      id: 'Remote',
      name: 'Remote'
    }
  ],
  'Expertise': [
    {
      id: 'Any',
      name: 'Any'
    },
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
    {
      id: 'Any',
      name: 'Any'
    },
    {
      id: 'Open',
      name: 'Open'
    },
    {
      id: 'Closed',
      name: 'Closed'
    }
  ]
}

/* CANDIDATE FILTER UTILS */
export const candidateFilterObject = {
  'Category': [
    {
      id: 'Any',
      name: 'Any'
    },
    ...expertises
  ],
  'Experience': [
    {
      id: 'Any',
      name: 'Any'
    },
    ...experienceOptions
  ],
  'Relocation': [
    {
      id: 'Any',
      name: 'Any'
    },
    {
      id: 'Yes',
      name: 'Yes'
    },
    {
      id: 'No',
      name: 'No'
    },
  ],
  'Remote Pref': [
    {
      id: 'Any',
      name: 'Any'
    },
    {
      id: 'Remote',
      name: 'Remote'
    },
    {
      id: 'On Site',
      name: 'On Site'
    },
  ],
  'US Authorized': [
    {
      id: 'Any',
      name: 'Any'
    },
    {
      id: 'Yes',
      name: 'Yes'
    },
    {
      id: 'No',
      name: 'No'
    },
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