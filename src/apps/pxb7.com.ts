import { defineGkdApp } from '@gkd-kit/define';
import { createSplashAdGroup, skipById } from '../splashAd';

export default defineGkdApp({
  id: 'pxb7.com',
  name: '螃蟹账号',
  groups: [
    createSplashAdGroup({
      key: 1,
      activityIds: ['com.pxb7.entrance.ui.flash.EntranceFlashActivity'],
      fastQuery: true,
      rules: [{ key: 1, matches: skipById('tvCountDown') }],
    }),
  ],
});
