import { ServicePage } from '../ServicePage';
import { getServiceById } from '../../data/services';

const service = getServiceById('cinematic-ai-ads');

export default function CinematicAIAds() {
  return <ServicePage service={service} />;
}