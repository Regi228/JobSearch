import searchWhite from '../../assets/images/search-white.png';
// TODO: imnport useEffect for exporeApi

export default function ExploreSearch() {
  // TODO: implement useEffect to grab initial results
  
  return (
    <div className="flex items-center justify-evenly p-4 h-36 w-220 border-solid border-2 border-gray rounded-2xl">
      <div className="h-24 w-24 ml-6 mr-10 bg-blue rounded-full flex justify-center items-center">
        <img src={searchWhite} alt="search icon" />
      </div>
      <input type="text" placeholder="Search for companies or jobs..." className="flex-1 h-5/6 placeholder-24" />
    </div>
  )
}
