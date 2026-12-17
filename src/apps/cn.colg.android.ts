import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'cn.colg.android',
  name: 'COLG玩家社区',
  groups: [
    {
      key: 1,
      name: '开屏广告',
      matchTime: 3000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 1,
          name: '点击跳过',
          matches:
            '@[clickable=true][visibleToUser=true] > [text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]',
        },
      ],
    },
  ],
});
