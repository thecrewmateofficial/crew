/**
 * One icon set across the site (Phosphor, duotone), chosen by the name of the
 * thing it labels. Unknown names get a neutral sparkle rather than nothing.
 */
import {
  PiCodeDuotone, PiBrowsersDuotone, PiSquaresFourDuotone, PiAddressBookDuotone, PiPlugsConnectedDuotone, PiShieldCheckDuotone,
  PiCompassDuotone, PiPenNibDuotone, PiMagnifyingGlassDuotone, PiTargetDuotone, PiFunnelDuotone, PiChartLineUpDuotone,
  PiRobotDuotone, PiFlowArrowDuotone, PiChatsCircleDuotone, PiEnvelopeSimpleDuotone, PiTreeStructureDuotone, PiGearSixDuotone,
  PiRocketLaunchDuotone, PiStorefrontDuotone, PiBriefcaseDuotone, PiUserFocusDuotone, PiBuildingsDuotone,
  PiPuzzlePieceDuotone, PiHeartDuotone, PiUsersThreeDuotone, PiMapTrifoldDuotone, PiPhoneCallDuotone, PiFileTextDuotone,
  PiSparkleDuotone, PiCpuDuotone, PiLightningDuotone, PiHandshakeDuotone, PiChatCircleTextDuotone,
} from 'react-icons/pi';

const MAP = {
  // technology
  'Custom software': PiCodeDuotone, 'Websites and web apps': PiBrowsersDuotone, 'Business platforms': PiSquaresFourDuotone,
  'CRM and ERP': PiAddressBookDuotone, Integrations: PiPlugsConnectedDuotone, 'Digital infrastructure': PiShieldCheckDuotone,
  // growth
  'Brand strategy': PiCompassDuotone, Content: PiPenNibDuotone, SEO: PiMagnifyingGlassDuotone, 'Performance marketing': PiTargetDuotone,
  'Lead generation': PiFunnelDuotone, 'Conversion optimisation': PiChartLineUpDuotone,
  // intelligence
  'Custom AI agents': PiRobotDuotone, 'Workflow automation': PiFlowArrowDuotone, 'WhatsApp automation': PiChatsCircleDuotone,
  'Email automation': PiEnvelopeSimpleDuotone, 'Connected systems': PiTreeStructureDuotone, 'Intelligent operations': PiGearSixDuotone,
  // who we work with
  startups: PiRocketLaunchDuotone, smes: PiStorefrontDuotone, agencies: PiBriefcaseDuotone, consultants: PiUserFocusDuotone, established: PiBuildingsDuotone,
  // philosophy
  'Systems, not projects': PiPuzzlePieceDuotone, 'Your business first': PiHeartDuotone, 'One crew': PiUsersThreeDuotone,
  // capabilities
  Technology: PiCodeDuotone, Growth: PiChartLineUpDuotone, Intelligence: PiCpuDuotone,
  // why Crewmate
  'One connected team': PiUsersThreeDuotone, 'Built around your business': PiPuzzlePieceDuotone, 'Business-first thinking': PiLightningDuotone,
  'Long-term partnership': PiHandshakeDuotone, 'Clear communication': PiChatCircleTextDuotone,
  // lead band
  'A clear growth plan': PiMapTrifoldDuotone, 'A call within one working day': PiPhoneCallDuotone, 'Fixed scope, in writing': PiFileTextDuotone,
};

const iconFor = (name) => MAP[name] || PiSparkleDuotone;

export function Ico({ name, className = '' }) {
  const I = iconFor(name);
  return <span className={`xico ${className}`.trim()} aria-hidden="true"><I /></span>;
}
