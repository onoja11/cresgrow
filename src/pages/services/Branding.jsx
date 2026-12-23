import { ServicePage } from '../ServicePage';
import { getServiceById } from '../../data/services';

const service = getServiceById('branding');

export default function Branding() {
  return <ServicePage service={service} />;
}