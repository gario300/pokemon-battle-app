import { useEffect, useRef } from 'react';
import { ActionLogProps, ActionLogController } from './ActionLog.model';

export const useActionLogController = (props: ActionLogProps): ActionLogController => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [props.logs]);

  return {
    scrollRef,
    logs: props.logs,
  };
};
