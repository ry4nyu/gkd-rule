import { defineGkdApp } from '@gkd-kit/define';
import { createSplashAdGroup, skipParent } from '../splashAd';

export default defineGkdApp({
  id: 'cn.colg.android',
  name: 'COLG玩家社区',
  groups: [
    createSplashAdGroup({
      key: 1,
      fastQuery: false,
      rules: [{ key: 1, name: '点击跳过', matches: skipParent }],
    }),
  ],
});
