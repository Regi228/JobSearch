import pyramid from '../../assets/icons/pyramid.svg';

export default function FeaturedTag () {

  return (
    <div className='flex items-center px-8 py-2 bg-emerald-400 rounded-full text-white mt-8 mb-4'>
      <img
        className='mr-6'
        src={pyramid}
        alt='featured icon'
      />
      InTulsa Featured
    </div>
  )
}
