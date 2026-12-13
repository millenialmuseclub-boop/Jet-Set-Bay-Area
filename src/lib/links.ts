import { Capacitor } from '@capacitor/core'
import { Browser } from '@capacitor/browser'

/** Opens a page of the website. On iPhone it opens in an in-app Safari view,
 *  so the site's own ads, affiliate links and analytics work as they do today. */
export async function openSite(url: string) {
  if (Capacitor.isNativePlatform()) {
    await Browser.open({ url, presentationStyle: 'popover' })
  } else {
    window.open(url, '_blank', 'noopener')
  }
}
