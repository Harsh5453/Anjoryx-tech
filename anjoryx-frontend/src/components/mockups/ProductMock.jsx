import AdmissionMock from './AdmissionMock';
import GymOSMock from './GymOSMock';
import LeadVexaShot from './LeadVexaShot';

const MOCKS = { admission: AdmissionMock, gymos: GymOSMock, leadvexa: LeadVexaShot };

export default function ProductMock({ slug, className }) {
  const Mock = MOCKS[slug];
  return Mock ? <Mock className={className} /> : null;
}
