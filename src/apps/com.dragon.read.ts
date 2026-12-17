import { defineGkdApp } from '@gkd-kit/define';
import { createSplashAdGroup, describedSkip } from '../splashAd';

export default defineGkdApp({
  id: 'com.dragon.read',
  name: '番茄免费小说',
  groups: [
    createSplashAdGroup({
      key: -1,
      matchTime: 10000,
      priorityTime: 10000,
      fastQuery: true,
      rules: [
        {
          key: 1,
          actionDelay: 1000, // 过早点击可能导致应用闪退
          matches: describedSkip,
          snapshotUrls: 'https://i.gkd.li/i/23282793',
        },
      ],
    }),
  ],
});
