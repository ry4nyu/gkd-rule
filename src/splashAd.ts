import type { RawAppGroup } from '@gkd-kit/api';

const skipText =
  '[text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]';

export const skipParent = `@[clickable=true][visibleToUser=true] > ${skipText}`;
export const describedSkip = `@[desc="跳过广告"][clickable=true] > ${skipText}`;

export const skipById = (vid: string) =>
  `[vid="${vid}"][visibleToUser=true][clickable=true]`;

export function createSplashAdGroup(
  options: Omit<RawAppGroup, 'name' | 'actionMaximum' | 'resetMatch'>,
): RawAppGroup {
  return {
    name: '开屏广告',
    matchTime: 3000,
    actionMaximum: 1,
    resetMatch: 'app',
    ...options,
  };
}
