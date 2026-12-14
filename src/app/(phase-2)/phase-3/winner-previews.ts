import 'server-only';

import { awardCategoryId, awardGroups } from '@/data/awards';
import { votingProfiles } from '@/data/voting';
import { votingProfiles as demoProfiles, demoProfileGalleries } from '@/data/voting-demo';

export type WinnerPreviewCard = {
  categoryId: string;
  name: string;
  image: string;
  href: string;
};

const previewCategories = awardGroups.flatMap((group, groupIndex) =>
  group.categories.map((_, categoryIndex) => awardCategoryId(groupIndex, categoryIndex)),
);
const categoriesWithoutProfiles = previewCategories.filter((categoryId) =>
  !votingProfiles.some((profile) => profile.categoryId === categoryId),
);

// Give each category one preview without inferring any official winner from the candidate pool.
export const winnerPreviewDetails = categoriesWithoutProfiles.flatMap((categoryId, index) => {
  const categoryDemos = demoProfiles.filter((profile) => profile.categoryId === categoryId);
  if (!categoryDemos.length) return [];
  const sample = categoryDemos[index % categoryDemos.length];
  const gallery = demoProfileGalleries[index % demoProfileGalleries.length];
  const imageIndex = index % gallery.length;
  return [{ ...sample, gallery: [...gallery.slice(imageIndex), ...gallery.slice(0, imageIndex)] }];
});

export const winnerPreviews: WinnerPreviewCard[] = previewCategories.flatMap((categoryId) => {
  const profile = votingProfiles.find((entry) => entry.categoryId === categoryId);
  if (profile) {
    return [{ categoryId, name: profile.name, image: profile.image.src, href: `/binh-chon/${profile.slug}` }];
  }
  const demo = winnerPreviewDetails.find((entry) => entry.categoryId === categoryId);
  return demo ? [{ categoryId, name: demo.name, image: demo.gallery[0].src, href: `/phase-3/ho-so/${demo.slug}` }] : [];
});
