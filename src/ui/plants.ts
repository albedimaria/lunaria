import type { Phase } from '../domain/types';

/** Tavole intere su fondo trasparente, per il quadrante (design/v4/plates.py). `ratio` = larghezza / altezza. */
export const PLANT_PLATE: Record<Phase, { source: number; ratio: number }> = {
  mestruale: { source: require('../../assets/plants/plate/papavero.webp'), ratio: 0.785 },
  follicolare: { source: require('../../assets/plants/plate/lunaria.webp'), ratio: 0.567 },
  ovulazione: { source: require('../../assets/plants/plate/belladonna.webp'), ratio: 0.863 },
  luteale: { source: require('../../assets/plants/plate/mandragora.webp'), ratio: 0.636 },
  premestruale: { source: require('../../assets/plants/plate/aconito.webp'), ratio: 0.721 },
};

/** Le stesse tavole in piccolo, in PNG: il widget non passa da expo-image. */
export const PLANT_PLATE_SMALL: Record<Phase, number> = {
  mestruale: require('../../assets/plants/plate-small/papavero.png'),
  follicolare: require('../../assets/plants/plate-small/lunaria.png'),
  ovulazione: require('../../assets/plants/plate-small/belladonna.png'),
  luteale: require('../../assets/plants/plate-small/mandragora.png'),
  premestruale: require('../../assets/plants/plate-small/aconito.png'),
};
