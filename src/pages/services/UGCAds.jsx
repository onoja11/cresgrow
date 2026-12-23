import { ServicePage } from '../ServicePage';
import { getServiceById } from '../../data/services';

const service = getServiceById('ugc-ads');

export default function UGCAds() {
  return <ServicePage service={service} />;
}