export interface LoadingViewProps {}

export interface LoadingController {
  isWakingServer: boolean;
  error: string | null;
  backendUrl: string | null;
}
