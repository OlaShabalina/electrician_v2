import { business } from '../config/business';
import { services } from '../data/services';

/** Services shown on the site — emergency is hidden if the business doesn't offer it. */
export const visibleServices = () => services.filter((s) => s.id !== 'emergency' || business.emergency.offered);

/** The eight services shown on the homepage and in the footer, in display order. */
export const homeServiceIds = ['repairs', 'lighting', 'powerpoints', 'switchboards', 'ceiling-fans', 'smoke-alarms', 'residential', 'commercial'];
