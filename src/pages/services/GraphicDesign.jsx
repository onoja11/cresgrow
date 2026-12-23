import { ServicePage } from '../ServicePage';
import { getServiceById } from '../../data/services';

const service = getServiceById('graphic-design');

export default function GraphicDesign() {
  return <ServicePage service={service} />;
}