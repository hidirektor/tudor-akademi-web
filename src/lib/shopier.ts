import { cacheLife } from "next/cache";
import type { CoverVariant, PlannerIconVariant, ShopierProduct, ShopierStoreData } from "@/types";

export const SHOPIER_STORE_URL = "https://www.shopier.com/ZEYNEPTUFANAKADEMI";

const PREFERRED_ORDER: Record<string, number> = {
  "50672537": 1,
  "50672561": 2,
  "50672389": 3,
  "50674741": 4,
  "50674696": 5,
};

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\u200b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveVisualVariants(
  title: string,
  index: number,
): { coverVariant: CoverVariant; iconVariant: PlannerIconVariant } {
  const normalized = title.toLocaleUpperCase("tr-TR");

  if (normalized.includes("KPSS")) {
    return { coverVariant: "beige", iconVariant: "math" };
  }
  if (normalized.includes("MATEMATİK") || normalized.includes("MATEMATIK")) {
    return { coverVariant: "burgundy", iconVariant: "root" };
  }
  if (normalized.includes("YKS")) {
    return { coverVariant: "burgundy", iconVariant: "calendar" };
  }
  if (normalized.includes("LGS")) {
    return { coverVariant: "cream", iconVariant: "book" };
  }
  if (normalized.includes("AGS")) {
    return { coverVariant: "forest", iconVariant: "check" };
  }

  const cycleCovers: CoverVariant[] = ["burgundy", "cream", "forest", "beige"];
  const cycleIcons: PlannerIconVariant[] = ["calendar", "book", "check", "math", "root"];

  return {
    coverVariant: cycleCovers[index % cycleCovers.length],
    iconVariant: cycleIcons[index % cycleIcons.length],
  };
}

interface ProductDetailMeta {
  description: string;
  inStock: boolean;
  isDigital: boolean;
}

async function fetchProductDetailMeta(productUrl: string): Promise<ProductDetailMeta> {
  try {
    const res = await fetch(productUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; TudorAkademiWeb/1.0)",
        Accept: "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(7000),
    });

    if (!res.ok) {
      return { description: "", inStock: true, isDigital: false };
    }

    const html = await res.text();
    const ogDescMatch = html.match(/<meta\s+property=["']og:description["']\s+content=["']([^"']*)["']/i);
    const outOfStockMatch = html.match(/"out_of_stock":\{"enabled":(true|false)\}/i);
    const digitalMatch = html.match(/"digital_product":\{"enabled":(true|false)\}/i);

    return {
      description: ogDescMatch ? decodeHtmlEntities(ogDescMatch[1]) : "",
      inStock: outOfStockMatch ? outOfStockMatch[1] !== "true" : true,
      isDigital: digitalMatch ? digitalMatch[1] === "true" : false,
    };
  } catch {
    return { description: "", inStock: true, isDigital: false };
  }
}

export async function getShopierStoreData(): Promise<ShopierStoreData> {
  "use cache";
  cacheLife("hours");

  try {
    const response = await fetch(SHOPIER_STORE_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; TudorAkademiWeb/1.0)",
        Accept: "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(9000),
    });

    if (!response.ok) {
      return { storeUrl: SHOPIER_STORE_URL, products: [] };
    }

    const html = await response.text();
    const cardRegex =
      /<div class="product-card shopier--product-card product-card-store">([\s\S]*?)<\/a><\/div>/g;

    const rawCards: Array<{
      id: string;
      url: string;
      rawTitle: string;
      priceFormatted: string;
      imageUrl: string;
      badgeDigital: boolean;
    }> = [];

    let match: RegExpExecArray | null;
    while ((match = cardRegex.exec(html)) !== null) {
      const cardHtml = match[1];
      const idMatch = cardHtml.match(/data-back-id="([^"]+)"/);
      const hrefMatch = cardHtml.match(/href="([^"]+)"/);
      const titleMatch = cardHtml.match(
        /shopier-store--store-product-card-title[^>]*>([\s\S]*?)<\/h3>/,
      );
      const priceValueMatch = cardHtml.match(/<span class="price-value">([^<]+)<\/span>/);
      const priceCurrencyMatch = cardHtml.match(/<span class="price-currency">([^<]+)<\/span>/);
      const dataPriceMatch = cardHtml.match(/data-price="([^"]+)"/);
      const imgMatch = cardHtml.match(/<img\s+src="([^"]+)"/);
      const badgeMatch = cardHtml.match(
        /shopier-store--store-product-card-label[^>]*>([\s\S]*?)<\/span>/,
      );

      if (!idMatch || !hrefMatch || !titleMatch) {
        continue;
      }

      const priceFormatted =
        priceValueMatch && priceCurrencyMatch
          ? `${decodeHtmlEntities(priceValueMatch[1])} ${decodeHtmlEntities(priceCurrencyMatch[1])}`
          : dataPriceMatch
            ? decodeHtmlEntities(dataPriceMatch[1])
            : "";

      const midImage = imgMatch ? imgMatch[1].trim() : "";
      const largeImage = midImage.replace("/pictures_mid/", "/pictures_large/");

      rawCards.push({
        id: idMatch[1].trim(),
        url: hrefMatch[1].trim(),
        rawTitle: decodeHtmlEntities(titleMatch[1]),
        priceFormatted,
        imageUrl: largeImage || midImage,
        badgeDigital: Boolean(badgeMatch && badgeMatch[1].trim().length > 0),
      });
    }

    const detailResults = await Promise.allSettled(
      rawCards.map((card) => fetchProductDetailMeta(card.url)),
    );

    const products: ShopierProduct[] = rawCards.map((card, index) => {
      const detail =
        detailResults[index]?.status === "fulfilled"
          ? detailResults[index].value
          : { description: "", inStock: true, isDigital: false };

      const variants = resolveVisualVariants(card.rawTitle, index);

      return {
        id: card.id,
        url: card.url,
        rawTitle: card.rawTitle,
        rawDescription: detail.description,
        priceFormatted: card.priceFormatted,
        imageUrl: card.imageUrl,
        isDigital: card.badgeDigital || detail.isDigital,
        inStock: detail.inStock,
        coverVariant: variants.coverVariant,
        iconVariant: variants.iconVariant,
      };
    });

    products.sort((a, b) => {
      const orderA = PREFERRED_ORDER[a.id] ?? 999;
      const orderB = PREFERRED_ORDER[b.id] ?? 999;
      return orderA - orderB;
    });

    return {
      storeUrl: SHOPIER_STORE_URL,
      products,
    };
  } catch {
    return {
      storeUrl: SHOPIER_STORE_URL,
      products: [],
    };
  }
}
