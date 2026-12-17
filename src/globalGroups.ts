import { defineGkdGlobalGroups } from '@gkd-kit/define';

import { fastSplashMatches, splashExclusions } from './splashAd';
import splashExcludedApps from './splashExcludedApps';

export default defineGkdGlobalGroups([
  {
    key: 0,
    name: '开屏广告-全局',
    disableIfAppGroupMatch: '开屏广告',
    matchLauncher: false,
    matchSystemApp: false,
    apps: splashExcludedApps.map((id) => ({ id, enable: false })),
    // 仅响应事件，不强制轮询。切换应用后最多点击一次。
    fastQuery: true,
    matchTime: 3000,
    actionMaximum: 1,
    resetMatch: 'app',
    rules: [
      {
        key: 0,
        anyMatches: fastSplashMatches,
        excludeMatches: splashExclusions,
      },
    ],
  },
]);
