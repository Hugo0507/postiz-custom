import { TiktokProvider } from '@gitroom/nestjs-libraries/integrations/social/tiktok.provider';

export class Tiktok2Provider extends TiktokProvider {
  override identifier = 'tiktok-2';
  override name = 'TikTok (App 2)';
  protected override clientId() { return process.env.TIKTOK_2_CLIENT_ID!; }
  protected override clientSecret() { return process.env.TIKTOK_2_CLIENT_SECRET!; }
}

export class Tiktok3Provider extends TiktokProvider {
  override identifier = 'tiktok-3';
  override name = 'TikTok (App 3)';
  protected override clientId() { return process.env.TIKTOK_3_CLIENT_ID!; }
  protected override clientSecret() { return process.env.TIKTOK_3_CLIENT_SECRET!; }
}

export class Tiktok4Provider extends TiktokProvider {
  override identifier = 'tiktok-4';
  override name = 'TikTok (App 4)';
  protected override clientId() { return process.env.TIKTOK_4_CLIENT_ID!; }
  protected override clientSecret() { return process.env.TIKTOK_4_CLIENT_SECRET!; }
}

export class Tiktok5Provider extends TiktokProvider {
  override identifier = 'tiktok-5';
  override name = 'TikTok (App 5)';
  protected override clientId() { return process.env.TIKTOK_5_CLIENT_ID!; }
  protected override clientSecret() { return process.env.TIKTOK_5_CLIENT_SECRET!; }
}
