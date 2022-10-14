import { useParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import { HiOutlineClipboardCheck } from 'react-icons/hi';

export default function Apply() {
  const { id } = useParams();

  function handleSubmit() {
    console.log(`Submitting application for job id: ${id}`);
  }

  return (<>
    <PageHeader
      headerText='Application Form'
      IconComponent={HiOutlineClipboardCheck}
      classOverride='h-20 w-20 stroke-royalBlue'
      colorizeStroke
      backButton
    />
    <form
      onSubmit={handleSubmit}
      className='w-80% mx-auto bg-white border-lightGrey border-2 border-solid rounded-2xl pt-28 pb-24 px-16'
    >
    </form>
  </>)
}