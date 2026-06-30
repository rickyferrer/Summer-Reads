import coverCovenantOfWater from '../../imports/convenant-of-water.jpg';
import coverSameAsEver from '../../imports/same-as-ever.jpg';
import coverTomorrow from '../../imports/tomorro-and-tomorrow-and-tomorrow.jpg';
import coverWarmthOfOtherSuns from '../../imports/warmth-of-other-suns.jpg';
import coverBeingMortal from '../../imports/being-mortal.jpg';
import coverOrbital from '../../imports/orbital.jpeg';
import coverThinkingFastAndSlow from '../../imports/thinking-fast-and-slow.jpg';
import coverNeverLetMeGo from '../../imports/never-let-me-go.jpg';

// Keyed by pick ID — takes priority over the Unsplash fallback images
export const COVER_OVERRIDES: Record<string, string> = {
  'pick-01': coverCovenantOfWater,
  'pick-02': coverSameAsEver,
  'pick-03': coverTomorrow,
  'pick-04': coverWarmthOfOtherSuns,
  'pick-05': coverBeingMortal,
  'pick-06': coverOrbital,
  'pick-09': coverThinkingFastAndSlow,
  'pick-17': coverNeverLetMeGo,
};
