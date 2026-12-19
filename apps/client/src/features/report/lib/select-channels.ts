import type {
  CategoryResponse,
  PlatformChannelResponse,
  ReportTargetsInput,
} from '@rastro/contracts';

const SOCIAL_DESTINATION = 'rede-social';
const APP_STORE_DESTINATION = 'loja-apps';
const APP_STORE_PLATFORM = 'APP_STORE';

export function channelsForReport(
  category: CategoryResponse,
  targets: ReportTargetsInput,
  channels: PlatformChannelResponse[],
): PlatformChannelResponse[] {
  const destinations = new Set(category.destinations.map((destination) => destination.slug));
  const profilePlatform = targets.profile?.platform;
  return channels.filter(
    (channel) =>
      channel.platform === profilePlatform ||
      (destinations.has(SOCIAL_DESTINATION) && channel.platform !== APP_STORE_PLATFORM) ||
      (destinations.has(APP_STORE_DESTINATION) && channel.platform === APP_STORE_PLATFORM),
  );
}

export function initialChannel(
  available: PlatformChannelResponse[],
  targets: ReportTargetsInput,
): PlatformChannelResponse | null {
  const byProfile = available.find((channel) => channel.platform === targets.profile?.platform);
  if (byProfile) {
    return byProfile;
  }
  return available.length === 1 ? (available[0] ?? null) : null;
}
