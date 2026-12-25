import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { resolveImageUrl } from "@/data/properties";

export interface Alliance {
  id: string;
  name: string;
  description: string;
  image: string;
  website: string;
  order: number;
}

export interface TeamAlbumItem {
  id: string;
  image: string;
  caption: string;
  category: string;
  order: number;
}

function byOrder(a: { order: number }, b: { order: number }) {
  return a.order - b.order;
}

/** Loads partner / alliance logos and photos shown on the About page. */
export async function fetchAlliances(): Promise<Alliance[]> {
  try {
    const snapshot = await getDocs(collection(db, "alliances"));
    return snapshot.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          name: String(data.name || ""),
          description: String(data.description || ""),
          image: data.image ? resolveImageUrl(String(data.image)) : "",
          website: String(data.website || ""),
          order: Number(data.order ?? 0),
        };
      })
      .filter((item) => item.name || item.image)
      .sort(byOrder);
  } catch (error) {
    console.warn("Could not load alliances from Firestore:", error);
    return [];
  }
}

/** Loads the CEO / team / office photo album shown on the About page. */
export async function fetchTeamAlbum(): Promise<TeamAlbumItem[]> {
  try {
    const snapshot = await getDocs(collection(db, "teamAlbum"));
    return snapshot.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          image: data.image ? resolveImageUrl(String(data.image)) : "",
          caption: String(data.caption || ""),
          category: String(data.category || ""),
          order: Number(data.order ?? 0),
        };
      })
      .filter((item) => item.image)
      .sort(byOrder);
  } catch (error) {
    console.warn("Could not load team album from Firestore:", error);
    return [];
  }
}
