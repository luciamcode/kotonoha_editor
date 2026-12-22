import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // 上書き更新の約束: appId は一度決めたら変えないこと。
  appId: 'jp.lucia.editor',
  appName: '言の葉エディタ',
  webDir: 'www',
};

export default config;
