export const pluralizedTypes = {
  candidate: 'candidates',
  candidates: 'candidates',
  company: 'companies',
  companies: 'companies',
  career: 'careers',
  job: 'careers', // jobs and careers get swapped around a lot from DB to DOM, but all pluralizations of job so far expect an output of 'careers' to match front-end design
  jobs: 'careers',
}

export const openJobStatuses = [
  'Active',
  'active',
  'Passive',
  'passive'
];