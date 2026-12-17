import type { Phase } from '../domain/types';

/** Tavole intere su fondo trasparente, per il quadrante (design/v4/plates.py). `ratio` = larghezza / altezza. */
export const PLANT_PLATE: Record<Phase, { source: number; ratio: number }> = {
  mestruale: { source: require('../../assets/plants/plate/papavero.webp'), ratio: 0.785 },
  follicolare: { source: require('../../assets/plants/plate/lunaria.webp'), ratio: 0.567 },
  ovulazione: { source: require('../../assets/plants/plate/belladonna.webp'), ratio: 0.863 },
  luteale: { source: require('../../assets/plants/plate/mandragora.webp'), ratio: 0.636 },
  premestruale: { source: require('../../assets/plants/plate/aconito.webp'), ratio: 0.721 },
};

/** Incisioni quadrate per il widget (scripts/recolor-plants.py). */
export const PLANT_IMAGE_SMALL: Record<Phase, number> = {
  mestruale: require('../../assets/plants/papavero-small.png'),
  follicolare: require('../../assets/plants/lunaria-small.png'),
  ovulazione: require('../../assets/plants/belladonna-small.png'),
  luteale: require('../../assets/plants/mandragora-small.png'),
  premestruale: require('../../assets/plants/aconito-small.png'),
};
