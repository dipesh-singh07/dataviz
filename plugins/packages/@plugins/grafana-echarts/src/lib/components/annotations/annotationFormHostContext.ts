import { createContext } from 'react';

/** A host that gives the result of a save later than the save promise can (the standalone renderer). */
export interface AnnotationFormHost {
  /** True while the last save has no result. The form then does not close and does not move. */
  busy: () => boolean;
  /**
   * Calls `listener` when the last save succeeds after its promise was rejected (a timeout). Returns the function
   * that removes the listener.
   */
  onLateSave: (listener: () => void) => () => void;
}

/**
 * With a host, the annotation editor closes only on Cancel or Escape, and not while a save is busy. The Grafana
 * panel gives no host.
 * https://react.dev/reference/react/createContext
 */
export const AnnotationFormHostContext = createContext<AnnotationFormHost | undefined>(undefined);
