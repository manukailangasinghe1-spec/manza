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

  // Seconds people wait on the download page before the download starts.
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
  }
};
