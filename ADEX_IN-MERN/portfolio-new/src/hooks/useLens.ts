import { useCallback, useState } from 'react';
import { isLensId, lensById, type Lens, type LensId } from '../data/lenses';

function fromUrl(): LensId {
  const value = new URLSearchParams(window.location.search).get('lens');
  return isLensId(value) ? value : 'all';
}

/** Current lens, kept in the URL (?lens=research) so a view can be shared as a link. */
export function useLens(): { lens: Lens; setLens: (id: LensId) => void; shareUrl: (id?: LensId) => string } {
  const [lensId, setLensId] = useState<LensId>(fromUrl);

  const buildUrl = useCallback((id: LensId) => {
    const url = new URL(window.location.href);
    url.hash = '';
    if (id === 'all') url.searchParams.delete('lens');
    else url.searchParams.set('lens', id);
    return url;
  }, []);

  const setLens = useCallback((id: LensId) => {
    setLensId(id);
    const url = buildUrl(id);
    url.hash = window.location.hash;
    try { window.history.replaceState(null, '', url); } catch { /* sandboxed frames can block this */ }
  }, [buildUrl]);

  const shareUrl = useCallback((id: LensId = lensId) => buildUrl(id).toString(), [buildUrl, lensId]);

  return { lens: lensById(lensId), setLens, shareUrl };
}
