import SearchBar from '../SearchBar';
import ResultCard from '../ResultCard';
// TODO: imnport useEffect for exporeApi

export default function ExploreSearch() {
  // TODO: implement useEffect to grab initial results
  const mockData = [
    {
      id: '1',
      title: 'Kum N Go',
      company: 'Kum N Go',
      logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/kumgo_2_eqbzbl.webp',
      salaryRange: '$80k-$90k',
      location: 'Remote',
      listingAge: '1 month',
      specialty: 'Technology'
    }
  ]
  
  return (
    <div className='flex flex-col items-center -mt-16 relative'>
      <SearchBar />
      <div id="search-results" className="flex flex-col items-center justify-center w-full py-5">
        {mockData.map(job => <ResultCard key={job.id} job={job} />)}
      </div>
    </div>
  )
}
