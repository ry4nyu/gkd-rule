// 开屏选择器与防误触条件改自 https://github.com/Lin-arm/GKD_subscription/blob/473dbc0541a0bb74d3d6b9c46043ca2d5f695c9d/src/globalGroups.ts
export const splashExclusions = [
  '([text="Submit" || text="书签" || text="NEXT" || text="覆盖" || text*="阅读并同意"][visibleToUser=true])',
  '([text*="搜索" || text="历史记录" || text$="在搜"][text.length>3 && text.length<7][visibleToUser=true])',
  '([text$="设置"][text.length<10][visibleToUser=true])',
  '([text*="跳过"][text="跳过空白" || (text*="跳过片" && text.length<10)][visibleToUser=true])',
  '([text^="选择"][text*="偏好" || text*="兴趣" || text*="喜好" || text*="行业"][text.length<10][visibleToUser=true])',
].join(' || ');

const skipText =
  '[text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]';

export const fastSplashMatches = [
  // 文字不可点击时优先点击小尺寸父控件，避免选中整块广告。
  `(@[clickable=true][visibleToUser=true][width<500 && height<300] > ${skipText}[clickable=false]) || (${skipText})`,
  // 共用一次“广告”查询，再按原条件筛选。
  '@[name$="View" || name$="LinearLayout"][clickable=true][childCount<3][width<300 && height<200] -(1,2) [text*="广告"][text^="互动广告" || text="广告"][visibleToUser=true]',
];
