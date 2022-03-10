import { useParams } from 'react-router-dom';

export default function Candidate() {
  const { id } = useParams();

  return (<>
    <div>Candidate {id}</div>
  </>)
}