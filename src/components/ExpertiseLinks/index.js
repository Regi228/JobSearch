import { useContext } from 'react';
import { Link } from 'react-router-dom';
import softwareEngineeringIcon from '../../assets/images/Symbol_softwareengineering.svg';
import salesAndBizDevIcon from '../../assets/images/Symbol_Salesbizdev.svg';
import marketingIcon from '../../assets/images/Symbol_marketing.svg';
import operationsIcon from '../../assets/images/Symbol_operations.svg';
import financeIcon from '../../assets/images/Symbol_finance.svg';
import { CategoryContext } from '../../services/CategoryContext';
import * as ROUTES from '../../routes';

export default function ExpertiseLinks() {
  const { categories } = useContext(CategoryContext);
  console.log(categories);
  return (
    <section className='mt-100 flex flex-col items-center'>
      <h4 className='text-h4 font-spaceGrotesk font-semibold text-darkGray'>
        Browse Opportunities by Career Expertise
      </h4>
      <div className='mt-20 flex'>
        {/* Software & Engineering */}
        <Link
          to={ROUTES.careers}
          className='flex flex-col items-center mx-15'
          state={{ expertise: 'Software & Engineering' }}
        >
          <img
            src={softwareEngineeringIcon}
            alt='Software Engineering Icon'
            className='w-54 h-54 mb-10'
          />
          <span className='text-ml text-darkGray'>Software &</span>
          <span className='text-ml text-darkGray'>Engineering</span>
        </Link>
        {/* Sales & Business Development */}
        <Link
          to={ROUTES.careers}
          className='flex flex-col items-center mx-15'
          state={{ expertise: 'Sales & Biz Dev' }}
        >
          <img
            src={salesAndBizDevIcon}
            alt='Sales & Biz Dev Icon'
            className='w-54 h-54 mb-10'
          />
          <span className='text-ml text-darkGray'>Sales & Business</span>
          <span className='text-ml text-darkGray'>Development</span>
        </Link>
        {/* Marketing */}
        <Link
          to={ROUTES.careers}
          className='flex flex-col items-center mx-15'
          state={{ expertise: 'Marketing' }}
        >
          <img
            src={marketingIcon}
            alt='Marketing Icon'
            className='w-54 h-54 mb-10'
          />
          <span className='text-ml text-darkGray'>Marketing</span>
        </Link>
        {/* Operations */}
        <Link
          to={ROUTES.careers}
          className='flex flex-col items-center mx-15'
          state={{ expertise: 'Operations' }}
        >
          <img
            src={operationsIcon}
            alt='Operations Icon'
            className='w-54 h-54 mb-10'
          />
          <span className='text-ml text-darkGray'>Operations</span>
        </Link>
        {/* Finance */}
        <Link
          to={ROUTES.careers}
          className='flex flex-col items-center mx-15'
          state={{ expertise: 'Finance' }}
        >
          <img
            src={financeIcon}
            alt='Finance Icon'
            className='w-54 h-54 mb-10'
          />
          <span className='text-ml text-darkGray'>Finance</span>
        </Link>
      </div>
    </section>
  )
}