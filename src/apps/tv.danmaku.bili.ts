import { defineGkdApp } from '@gkd-kit/define';
import { createSplashAdGroup, skipById } from '../splashAd';

export default defineGkdApp({
  id: 'tv.danmaku.bili',
  name: '哔哩哔哩',
  groups: [
    createSplashAdGroup({
      key: -1,
      activityIds: ['tv.danmaku.bili.MainActivityV2'],
      fastQuery: true,
      matchRoot: true,
      rules: [
        {
          key: 1,
          anyMatches: [skipById('count_down'), skipById('skip')],
        },
      ],
    }),
    {
      key: 1,
      name: '视频广告',
      enable: true,
      activityIds: [
        'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
      ],
      rules: [
        {
          key: 1,
          fastQuery: true,
          matches:
            '@[vid="more_layout"][clickable=true][visibleToUser=true][parent.parent.vid="ad_tint_frame"]',
        },
        {
          key: 2,
          preKeys: [1],
          matches:
            '@[vid="reason1_layout"][clickable=true][visibleToUser=true] > [text="不想看该内容"][visibleToUser=true]',
        },
      ],
    },
  ],
});
