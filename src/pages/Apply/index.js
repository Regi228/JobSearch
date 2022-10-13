import { useParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import { HiOutlineClipboardCheck } from 'react-icons/hi';
import useWindowDimensions from '../../hooks/windowDimensions';

function Header() {
  const { width } = useWindowDimensions();

  if (width > 768) {
    return (
      <PageHeader
        headerText='Application Form'
        IconComponent={HiOutlineClipboardCheck}
        classOverride='h-20 w-20 stroke-royalBlue'
      />
    );
  } else {
    return null;
  }
}

export default function Apply() {
  const { id } = useParams();

  function handleSubmit() {
    console.log(`Submitting application for job id: ${id}`);
  }

  return (<>
    <Header />
    <form
      onSubmit={handleSubmit}
      className='w-300 h-70% bg-white overflow-y-hidden border-lightGrey border-2 border-solid rounded-2xl absolute relative top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 '
    >
    </form>
  </>)
}