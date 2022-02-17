// TODO: Import useState
import searchWhite from '../../assets/images/search-white.png';

export default function SearchBar() {
  // TODO: implement useState to hide search icon on focus
  
  return (
    <div className="flex items-center justify-evenly p-4 h-36 w-210 bg-white border-solid border-2 border-lightGray rounded-2xl">
      <div className="h-24 w-24 ml-6 mr-10 bg-blue rounded-full flex justify-center items-center">
        <img src={searchWhite} alt="search icon" />
      </div>
      <input type="text" placeholder="Search for companies or jobs..." className="flex-1 h-5/6 placeholder-24" />
    </div>
  )
}
