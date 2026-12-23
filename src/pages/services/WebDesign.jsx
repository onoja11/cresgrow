import { ServicePage } from '../ServicePage';
import { getServiceById } from '../../data/services';

const service = getServiceById('web-design');

export default function WebDesign() {
  return <ServicePage service={service} />;
}