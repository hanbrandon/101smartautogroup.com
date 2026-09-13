import { client, urlFor } from './client';

export interface DealItem {
  _id?: string;
  image: string;
  title: string;
  price?: string;
  tag?: string;
}

export const DEFAULT_DEALS: DealItem[] = [
  {
    image: "/featured/deal-1.png",
    title: "101 Auto Group Featured Deal 1",
    price: "Inquire for Price",
    tag: "Special Offer"
  },
  {
    image: "/featured/deal-2.png",
    title: "101 Auto Group Featured Deal 2",
    price: "Inquire for Price",
    tag: "Featured"
  }
];

export async function getFeaturedDeals(): Promise<DealItem[]> {
  try {
    if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID === 'your-project-id') {
      return DEFAULT_DEALS;
    }

    const deals = await client.fetch(`*[_type == "featuredDeal"] | order(order asc, _createdAt desc){
      _id,
      title,
      price,
      tag,
      image
    }`);

    if (!deals || deals.length === 0) {
      return DEFAULT_DEALS;
    }

    return deals.map((deal: any) => ({
      _id: deal._id,
      title: deal.title || "Featured Deal",
      price: deal.price || "Inquire for Price",
      tag: deal.tag || "Special Offer",
      image: deal.image ? urlFor(deal.image).url() : "/featured/deal-1.png"
    }));
  } catch (error) {
    console.warn("Failed to fetch deals from Sanity, using fallback:", error);
    return DEFAULT_DEALS;
  }
}

// ─── Gallery Folder ───

export interface GalleryImage {
  _key: string;
  image: string;
  alt: string;
  caption?: string;
  folderTitle: string;
  folderId: string;
}

export const DEFAULT_GALLERY_IMAGES: GalleryImage[] = DEFAULT_DEALS.map((deal, i) => ({
  _key: `default-${i}`,
  image: deal.image,
  alt: deal.title,
  caption: deal.title,
  folderTitle: 'Default',
  folderId: 'default',
}));

export async function getGalleryImages(): Promise<GalleryImage[]> {
  try {
    if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID === 'your-project-id') {
      return DEFAULT_GALLERY_IMAGES;
    }

    const folders = await client.fetch(`*[_type == "galleryFolder" && isActive == true] | order(order asc, _createdAt desc){
      _id,
      title,
      images[]{
        _key,
        alt,
        caption,
        asset->{
          _id,
          url
        },
        hotspot,
        crop
      }
    }`);

    if (!folders || folders.length === 0) {
      // Fallback: try legacy featuredDeal data
      const legacyDeals = await getFeaturedDeals();
      if (legacyDeals.length > 0 && legacyDeals !== DEFAULT_DEALS) {
        return legacyDeals.map((deal, i) => ({
          _key: deal._id || `legacy-${i}`,
          image: deal.image,
          alt: deal.title,
          caption: deal.title,
          folderTitle: 'Featured Deals',
          folderId: 'legacy',
        }));
      }
      return DEFAULT_GALLERY_IMAGES;
    }

    const allImages: GalleryImage[] = [];
    for (const folder of folders) {
      if (folder.images) {
        for (const img of folder.images) {
          allImages.push({
            _key: img._key,
            image: img.asset?.url
              ? urlFor(img).url()
              : "/featured/deal-1.png",
            alt: img.alt || folder.title,
            caption: img.caption || undefined,
            folderTitle: folder.title,
            folderId: folder._id,
          });
        }
      }
    }

    return allImages.length > 0 ? allImages : DEFAULT_GALLERY_IMAGES;
  } catch (error) {
    console.warn("Failed to fetch gallery images from Sanity, using fallback:", error);
    return DEFAULT_GALLERY_IMAGES;
  }
}

