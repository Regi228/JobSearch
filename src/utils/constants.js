export const pluralizedTypes = {
  candidate: 'candidates',
  company: 'companies',
  career: 'careers',
  job: 'careers', // jobs and careers get swapped around a lot from DB to DOM, but all pluralizations of job so far expect an output of 'careers' to match front-end design
}

export const openJobStatuses = [
  'Active',
  'active',
  'Passive',
  'passive'
];