import DashboardHeader from '../../components/DashboardHeader';
import Filters from '../../components/Filters';

const filterObject = {
  'Job Status': [
    'Any',
    'Open',
    'Closed'
  ]
}

export default function Applications() {

  function handleFilterChange() {
    console.log('BARK');
  }
  
  return (
    <section>
      <DashboardHeader headerText='Your Applications' />
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={filterObject} />
    </section>
  )
}