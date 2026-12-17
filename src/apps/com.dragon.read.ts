import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.dragon.read',
  name: '番茄免费小说',
  groups: [
    {
      key: -1,
      name: '开屏广告',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      priorityTime: 10000,
      rules: [
        {
          fastQuery: true,
          actionDelay: 1000, // 过早点击可能导致应用闪退
          matches:
            '@[desc="跳过广告"][clickable=true] > [text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/23282793',
        },
      ],
    },
    {
      key: 1,
      name: '更新提示',
      enable: true,
      activityIds: ['com.dragon.read.pages.main.MainFragmentActivity'],
      rules: [
        {
          key: 1,
          matches:
            '@[vid="jzg"][text="以后再说"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
