import HomePageClient from "@/components/HomePageClient";
import { getShopierStoreData } from "@/lib/shopier";

export default async function HomePage() {
  const storeData = await getShopierStoreData();

  return <HomePageClient storeData={storeData} />;
}
