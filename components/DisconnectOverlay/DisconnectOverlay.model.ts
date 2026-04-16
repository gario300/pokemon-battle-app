import { Player } from '../../services/socket/socket.model';

export interface DisconnectOverlayProps {}

export interface DisconnectOverlayController {
  isVisible: boolean;
  opponent: Player | undefined;
}
