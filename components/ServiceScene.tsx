import { scenes } from '@/lib/scenes';
import type { IconName } from '@/lib/icons';

/** A service page's hero art: the isometric scene for that service (decorative). */
export function ServiceScene({ name }: { name: IconName }) {
  return <div className="svc-scene" aria-hidden="true" dangerouslySetInnerHTML={{ __html: scenes[name] }} />;
}
