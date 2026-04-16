'use client';
import { useActionLogController } from './ActionLog.controller';
import { ActionLogProps } from './ActionLog.model';
import './ActionLog.styles.css';

export const ActionLog = (props: ActionLogProps) => {
  const { scrollRef, logs } = useActionLogController(props);

  return (
    <div className="w-full max-w-sm bg-black/40 border border-white/20 rounded-xl p-3 h-32 flex flex-col box-shadow-neon mt-4 md:mt-0">
      <h3 className="font-heading text-xs text-secondary/80 mb-1 border-b border-white/10 pb-1">Battle Log</h3>
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-primary/50 scrollbar-track-transparent"
      >
        {logs.map((log, i) => (
          <div 
            key={i} 
            className={`text-sm font-nunito p-2 rounded-lg bg-white/5 border border-white/5 shadow-inner transition-all duration-300 animate-in fade-in slide-in-from-bottom-2
              ${log.type === 'damage' ? 'border-l-2 border-l-accent text-rose-200' : ''}
              ${log.type === 'faint' ? 'border-l-2 border-l-red-500 bg-red-500/10 text-red-200 font-bold' : ''}
              ${log.type === 'system' ? 'border-l-2 border-l-primary text-secondary' : 'text-gray-300'}
            `}
          >
            {log.message}
          </div>
        ))}
        {logs.length === 0 && (
          <div className="text-gray-500 text-sm italic text-center mt-4">The battle is starting...</div>
        )}
      </div>
    </div>
  );
};
