import { useParams } from 'react-router-dom'
import LeadPageComponent from '../components/LeadPage/LeadPage'

export default function LeadDetail() {
  const { id } = useParams()
  return <LeadPageComponent leadId={id} />
}