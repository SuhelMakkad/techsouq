export const mapFields = [
  { key: 'direct', label: 'Interactive loads with immediate display', value: 20000 },
  { key: 'images', label: 'Static image requests with previews', value: 60000 },
  { key: 'later', label: 'Interactive loads with previews or button', value: 4000 },
  { key: 'otherDynamic', label: 'Other Dynamic Maps loads', value: 0 },
  { key: 'otherStatic', label: 'Other Static Maps requests', value: 0 },
] as const;

type MapField = (typeof mapFields)[number]['key'];
type Counts = Record<MapField, string>;

const cap = 10000;
const limit = 100000;

export function compareMapCosts(input: Counts) {
  const counts = {} as Record<MapField, number>;

  for (const { key } of mapFields) {
    const raw = input[key].trim();

    if (!/^[0-9]+$/.test(raw) || Number(raw) > limit) {
      return {
        field: key,
        error: 'Enter a whole number from 0 to 100,000 without commas.',
      } as const;
    }

    counts[key] = Number(raw);
  }

  const { direct, images, later, otherDynamic, otherStatic } = counts;

  for (const key of ['direct', 'later', 'images'] as const) {
    const other = key === 'images' ? otherStatic : otherDynamic;

    if (counts[key] + other > limit) {
      const service = key === 'images' ? 'Static' : 'Dynamic';

      return {
        field: key,
        error: `Including other ${service} Maps use takes this option above 100,000. Check both counts or use Google’s full price table.`,
      } as const;
    }
  }

  // Use thousandths of a US dollar so one extra load can break a tie.
  const dynamicLeft = Math.max(0, cap - otherDynamic);
  const staticLeft = Math.max(0, cap - otherStatic);

  const immediate = Math.max(0, direct - dynamicLeft) * 7;
  const previews = Math.max(0, images - staticLeft) * 2;
  const opened = Math.max(0, later - dynamicLeft) * 7;

  return { immediate, previews, opened, difference: previews + opened - immediate } as const;
}
