import { Link } from 'react-router-dom';
import * as ROUTES from '../../../routes';
import PropTypes from 'prop-types';
import FavoriteButton from '../FavoriteButton';
import Checkbox from '../Checkbox';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
// import featuredIcon from '../../../assets/icons/pyramid.svg';
import { calculatePostingAge } from '../../../utils/formatFunctions';

export default function CompactCareerCard({ data, active, agoDate, isFavoriteOverride = null, agoText = 'Saved', selectableProps = null }) {
  const postingAge = calculatePostingAge(agoDate);

  return (
    <div
      className='relative'
      key={data.id}
    >
      <Link
        to={`${ROUTES.careers}/${data.id}`}
        className='flex px-16 pt-16 h-full w-130 pb-10 cursor-pointer bg-white border border-disabledGrey border-solid rounded-3xl remove-outline hover:border-royalBlue focus:border-cyan active:border-cyan hover:border-3 focus:border-3 active:border-3'
        tabIndex='0'
        state={ Boolean(active) }
      >
        {/* Card Image */}
        <div className='flex flex-col space-y-4 h-full'>
          <div className='h-48 w-48 p-4 mr-18 flex justify-center items-center border border-solid border-smokeGray'>
            { renderCardImage(data) }
          </div>
          <p className='text-sm text-zinc-700 font-roboto mt-8'>{ data.clientCorporation }</p>

          {/* Title */}
          <div className='flex'>
            <h6 className='text-lg overflow-hidden line-clamp-3 font-spaceGrotesk font-semibold text-royalBlue leading-none'>{data.title}</h6>
          </div>

          {/* Posting age */}
          <div className='border-1 border-t border-gray-300 py-4 mt-4 justify-self-end'>
            <p className='text-grey-700 opacity-50'>{agoText} {postingAge}</p>
          </div>
        </div>
      </Link>
      {
        selectableProps && selectableProps.selectable ?
          <Checkbox
            id={data.id}
            checked={selectableProps.selected?.includes(data.id)}
            onChange={selectableProps.handleClick}
          />
          : 
          <FavoriteButton
            type={'job'}
            data={data}
            isFavoriteOverride={isFavoriteOverride} />
      }
    </div>
  )
}

CompactCareerCard.propTypes = {
  data: PropTypes.shape({
    id: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    clientCorporation: PropTypes.string,
    company_logo: PropTypes.string,
    role: PropTypes.string,
    title: PropTypes.string,
    employmentType: PropTypes.string,
    onSite: PropTypes.string,
    salary: PropTypes.string,
    salaryUnit: PropTypes.string,
    createdAt: PropTypes.string,
    category: PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string
    })
  }).isRequired,
  index: PropTypes.number,
  active: PropTypes.bool,
  agoDate: PropTypes.string,
  isFavoriteOverride: PropTypes.bool,
  agoText: PropTypes.string,
  selectableProps: PropTypes.shape({
    selectable: PropTypes.bool,
    selected: PropTypes.arrayOf(PropTypes.string),
    setSelected: PropTypes.func
  })
}

function renderCardImage(data) {
  if ( !data.company_logo ) {
    return <CareerIcon className='h-28 w-full fill-royalBlue' />
  } else {
    return <img
      className=''
      src={data.company_logo}
    />
  }
}

// function renderFeaturedIcon(isFeatured) {
//   if (!isFeatured) {
//     return null;
//   } else {
//     return (
//       <div className='flex justify-center gap-[10px] items-center w-48 px-m py-xxs bg-searchGreen rounded-full ml-8'>
//         <img
//           src={featuredIcon}
//           alt='intulsa' />
//         <p className='text-sm font-bold text-white'>InTulsa Featured</p>
//       </div>
//     )
//   }
// }
