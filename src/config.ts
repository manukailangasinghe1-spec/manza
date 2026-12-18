// ============================================================
//  Manza website settings. Change only the values on the right.
// ============================================================

export type AdSlotName =
  | 'homeTop' | 'homeMiddle' | 'homeBottom'
  | 'downloadTop' | 'downloadSide' | 'downloadBottom'
  | 'guidesTop' | 'guideTop' | 'guideBottom'
  | 'templatesTop' | 'screensTop' | 'newsTop';

export const CONFIG = {
  siteName: 'Manza',

  // The direct link to MANZA-STUDIO-Setup.exe (for example a GitHub Release asset link).
  downloadUrl: 'https://github.com/manukailangasinghe1-spec/manza/releases/latest/download/MANZA-STUDIO-Setup.exe',
  version: '2.9.1',
  size: '1.5 GB',
  released: 'December 2026',

  // Seconds people wait on the download page before the download button appears.
  waitSeconds: 10,

  // Shown on the contact page and in the privacy policy.
  contactEmail: 'hello@manza.online',

  // Google AdSense. Leave client empty until AdSense approves your site.
  // client looks like 'ca-pub-1234567890123456'. Slot ids come from AdSense > Ads > By ad unit.
  adsense: {
    client: '',
    slots: {
      homeTop: '',
      homeMiddle: '',
      homeBottom: '',
      downloadTop: '',
      downloadSide: '',
      downloadBottom: '',
      guidesTop: '',
      guideTop: '',
      guideBottom: '',
      templatesTop: '',
      screensTop: '',
      newsTop: ''
    } as Record<AdSlotName, string>
  },

  // Adsterra. Paste each ad unit's script address (the src="..." part of its code, starting with https:).
  // Leave a value empty to turn that format off. Adsterra is used only while adsense.client is empty.
  adsterra: {
    popunder: 'https://abscloud.org/1/5c669f3be7672eedb6e7e163a78129e7',     // Popunder script src
    socialBar: 'https://bauval.org/14/0b60de5d6b2bb0ddcf2e27fe6598c4b9',     // Social Bar script src
    native: 'https://bauval.org/21/72f533b599ce198c38a5800c882a241e',        // Native Banner script src (its container id is worked out from it)
    banner728: 'https://bauval.org/22/9ef7e1fc042f7c478a7c0bb6cc63c0c6',     // 728x90 banner script src
    banner300: 'https://bauval.org/22/1c497ad5326e2f537bdd89f0edc95027',     // 300x250 banner script src
    banner320: 'https://bauval.org/22/f7b94f77fb072a0c56aaae7420d2e65f',     // 320x50 banner (phones) script src
    directLink: 'https://araplhn.org/4/fe9361b3887bffc4cbd0d39f9a28f73c'     // Smartlink URL, shown as a labelled "Sponsored" link
  }
};

/** Which ad each slot shows when Adsterra is used. 'wide' is 728x90 on big screens and 320x50 on phones. */
export const ADSTERRA_SLOTS: Record<AdSlotName, 'wide' | 'box' | 'native'> = {
  homeTop: 'wide', homeMiddle: 'box', homeBottom: 'native',
  downloadTop: 'wide', downloadSide: 'box', downloadBottom: 'native',
  guidesTop: 'wide', guideTop: 'wide', guideBottom: 'native',
  templatesTop: 'wide', screensTop: 'wide', newsTop: 'wide'
};
