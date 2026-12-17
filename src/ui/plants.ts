import type { Phase } from '../domain/types';

/** Incisioni già ricolorate (scripts/recolor-plants.py). */
export const PLANT_IMAGE: Record<Phase, number> = {
  mestruale: require('../../assets/plants/papavero.png'),
  follicolare: require('../../assets/plants/lunaria.png'),
  ovulazione: require('../../assets/plants/belladonna.png'),
  luteale: require('../../assets/plants/mandragora.png'),
  premestruale: require('../../assets/plants/aconito.png'),
};

export const PLANT_IMAGE_SMALL: Record<Phase, number> = {
  mestruale: require('../../assets/plants/papavero-small.png'),
  follicolare: require('../../assets/plants/lunaria-small.png'),
  ovulazione: require('../../assets/plants/belladonna-small.png'),
  luteale: require('../../assets/plants/mandragora-small.png'),
  premestruale: require('../../assets/plants/aconito-small.png'),
};
