import { RefObject } from 'react';
import { BattleLogItem } from '../../services/socket/socket.model';

export interface ActionLogProps {
  logs: BattleLogItem[];
}

export interface ActionLogController {
  scrollRef: RefObject<HTMLDivElement | null>;
  logs: BattleLogItem[];
}
