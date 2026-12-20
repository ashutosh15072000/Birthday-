import cake from './assets/images/chocolate_strawberry_cake_1797769492348.jpg';
import pinkRose from './assets/images/pink_rose_bloom_1797769492672.jpg';
import floralSprig from './assets/images/floral_corner_sprig_1797769494197.jpg';
import clouds from './assets/images/hero_clouds_backdrop_1797769494842.jpg';
import crimsonRoses from './assets/images/crimson_roses_corner_1797769494031.jpg';
import albumCover from './assets/images/song_album_cover_1797769495302.jpg';

export const ASSETS = {
  cake,
  pinkRose,
  floralSprig,
  clouds,
  crimsonRoses,
  albumCover,
} as const;

// Auto-load any photos the user drops into src/assets/images/polaroids/, album/, or lock/
const polaroidModules = import.meta.glob<string>(
  './assets/images/polaroids/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const albumModules = import.meta.glob<string>(
  './assets/images/album/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const lockModules = import.meta.glob<string>(
  './assets/images/lock/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

function mapGlobToSlots(
  modules: Record<string, string>,
  prefix: 'p' | 'a',
  maxSlots = 20
): Record<string, string> {
  const sortedEntries = Object.entries(modules).sort(([pathA], [pathB]) =>
    pathA.localeCompare(pathB, undefined, { numeric: true, sensitivity: 'base' })
  );
  const result: Record<string, string> = {};
  sortedEntries.slice(0, maxSlots).forEach(([, url], idx) => {
    result[`${prefix}${idx + 1}`] = url;
  });
  return result;
}

export const BUNDLED_POLAROID_PHOTOS = mapGlobToSlots(polaroidModules, 'p', 20);
export const BUNDLED_ALBUM_PHOTOS = mapGlobToSlots(albumModules, 'a', 20);
export const BUNDLED_LOCK_PHOTO: string | undefined = Object.entries(lockModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))[0]?.[1];
