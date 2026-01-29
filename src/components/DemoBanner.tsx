import React from 'react';
import { Info, X } from 'lucide-react';
import { DEMO_MODE } from '../firebase/config';

export const DemoBanner: React.FC = () => {
  const [visible, setVisible] = React.useState(true);

  if (!DEMO_MODE || !visible) return null;

  return (
    <div className="bg-secondary/50 border-b border-primary/10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1">
            <div className="p-1.5 bg-primary/10 rounded-lg">
              <Info className="w-4 h-4 text-primary flex-shrink-0" />
            </div>
            <div className="text-sm">
              <p className="text-foreground">
                Mode Démonstration
              </p>
              <p className="text-muted-foreground text-xs">
                Vous testez l'application avec des données de démonstration. 
                Pour utiliser vos propres données, configurez Firebase dans{' '}
                <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono">/firebase/config.ts</code>
              </p>
            </div>
          </div>
          <button
            onClick={() => setVisible(false)}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all flex-shrink-0"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};