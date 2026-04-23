export const VideoApiAdapterMap = {
  dailyvideo: import("../../3rdPartyIntegrations/dailyvideo/VideoApiAdapter"),
  zoomvideo: import("../../3rdPartyIntegrations/zoomvideo/VideoApiAdapter"),
} as const;
