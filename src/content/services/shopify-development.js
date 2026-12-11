// Shopify Development: service page content
export const slug = "shopify-development";

export const content = {
  blurb: "Shopify stores with fewer apps, faster product pages and a checkout that still works after the next update.",
  intro: "Shopify development is the setup, theme coding and app work that turns a Shopify account into a store that fits your products. Qulift is a Shopify development agency for new stores, theme rebuilds and migrations. Most stores that come under strain have the same trouble: a dozen apps each solving a small problem and slowing every product page.",
  audience: "For retailers launching online, brands outgrowing a starter theme, and stores leaving WooCommerce, Magento or Wix. Wholesale and subscription sellers fit too. If the store runs well and traffic is the gap, you want [ecommerce SEO](/services/ecommerce-seo/) instead.",
  takeaways: [
    "Removing an app doesn't always remove its code, so old leftovers can still slow your theme.",
    "Deep checkout changes need Shopify Plus, while thank-you page extensions work on standard plans.",
    "Collection pages usually attract broader searches than products and deserve real copy.",
    "Complete product data feeds Google Shopping, social catalogs and AI shopping assistants alike."
  ],
  benefits: [
    "Product pages that answer size, delivery and returns before the cart",
    "Fewer apps to pay for, update and blame",
    "Staff build new landing pages from sections, with no code",
    "Migrations that carry customers, orders, reviews and rankings across",
    "Sales recorded once, so ad platforms learn from correct numbers",
    "A store owner account that stays yours throughout"
  ],
  features: [
    { t: "Store setup", d: "Products, variants, collections, shipping zones, taxes, payments and policies configured for the countries you sell to, then tested with sample orders." },
    { t: "Theme development", d: "A custom or adapted theme built from sections and blocks, so merchandisers can rearrange pages in the editor without calling a developer." },
    { t: "Platform migrations", d: "Catalog, customers and order history moved from WooCommerce, Magento, Wix or BigCommerce, with a redirect for every old product and category address." },
    { t: "App audit", d: "We list each app, what it adds to load time and whether anyone uses it. Many can be replaced by native features or light code." },
    { t: "Functions and extensions", d: "Custom discounts, delivery rules and post-purchase blocks made with Shopify Functions and checkout UI extensions, which keep working through platform upgrades." },
    { t: "Markets and B2B", d: "Local currencies, languages and domains through Shopify Markets, plus company accounts and price lists for wholesale buyers where your plan allows." }
  ],
  steps: [
    { t: "Store review", d: "We place an order on your store, read the app list, look at search and sales data, and agree what must change first." },
    { t: "Catalog clean-up", d: "Titles, options, images, metafields and collections are put in order. A tidy catalog makes all the theme work that follows shorter." },
    { t: "Theme build", d: "Work happens on an unpublished copy. Product and collection templates come first, because most shoppers land there from ads and search." },
    { t: "Order testing", d: "Cards, wallets, discounts, refunds, emails and pixels are tested on phones before publishing, at a quiet hour chosen with you." }
  ],
  sections: [
    {
      h: "Why is my Shopify store slow or not selling?",
      ps: ["Check apps, images and unanswered questions, in that order. Shopify's servers are rarely the cause. We see whether the page is slow, unclear or distrusted, because each needs different work."],
      table: {
        head: ["Problem", "Usual cause", "Fix"],
        rows: [
          ["Product page takes ages on mobile", "App scripts and huge photos", "Remove apps, resize images, delay widgets"],
          ["Add to cart high, checkout low", "Shipping shown too late", "Show delivery terms on the product page"],
          ["Plenty of visits, few carts", "No size, fit or material detail", "Add specs, scale photos and buyer reviews"],
          ["Collections don't rank", "Grid of products with no text", "Short buying guide and useful filters"],
          ["Ads report more sales than Shopify", "Two pixels firing per order", "Keep one, remove duplicate events"]
        ]
      }
    },
    {
      h: "Theme customization or a fully custom build?",
      ps: ["Start with a good theme unless your products demand otherwise. A candle brand in Melbourne needs strong photos and a clear collection structure, which an official theme handles. Custom work pays off when the buying decision is complicated."],
      list: [
        "**Adapt a theme** if you sell fewer than a few hundred simple products and want to launch soon.",
        "**Build custom sections** if you sell by size, bundle, subscription or compatibility, such as car parts by vehicle.",
        "**Consider headless** only when an in-house team can maintain it. It brings freedom along with a second system.",
        "**Move to Plus** when wholesale, checkout rules or several stores justify it. Traffic alone isn't a reason."
      ]
    },
    {
      h: "What should Shopify stores prepare for 2027?",
      ps: [
        "Clean up the old checkout customizations first. Shopify has replaced checkout.liquid and additional scripts with [checkout extensibility](https://help.shopify.com/en/manual/checkout-settings/checkout-extensibility/checkout-upgrade), and script tags on thank-you and order status pages have been switched off. If a survey, upsell or tracking code vanished from those pages, that is probably why.",
        "The second job for 2027 is product data. Shopping assistants compare items from feeds and page text, so write the material, dimensions, fit, care and compatibility as facts. 'Waterproof to 10,000 mm, 480 grams' can be matched to a request. 'Perfect for any adventure' can't.",
        "Store those facts in metafields instead of the description box. A metafield such as 'fabric weight' can appear on the page, power a filter, and go out in your product feed, all from a single entry. Start with your twenty best sellers, agree on ten facts that buyers ask about, and fill them in. It's tedious work that your customer service team can do well, because they answer those questions daily."
      ]
    },
    {
      h: "How do we measure a Shopify project?",
      ps: [
        "We watch conversion rate by device, average order value, add-to-cart rate, checkout completion and repeat orders. Totals alone can fool you: a sale week hides a broken mobile menu. We compare similar weeks and separate new customers from returning ones.",
        "Shopify, GA4 and ad platforms will never agree exactly, since each counts differently. Use Shopify's orders as the truth and treat the rest as direction. Our [analytics setup](/services/analytics-tracking/) removes the avoidable gaps. After that, [conversion work](/services/conversion-rate-optimization/) and [Klaviyo email flows](/services/email-marketing/) raise what each visitor is worth.",
        "Segment before judging a change. Suppose a Melbourne candle shop improves its product page, and overall conversion barely moves. Split by device and you may find mobile rose while desktop fell because a new banner hid the button. Without the split, a good idea would have been thrown away. We note the date of every theme and app change so that a jump or dip can be traced."
      ]
    },
    {
      h: "How do you move to Shopify without losing sales?",
      ps: [
        "Move in a quiet trading period and never in the run-up to your busiest season. Shopify uses fixed paths such as /products/ and /collections/, so nearly all old addresses will change. Each one that has traffic or links needs a redirect.",
        "Customer passwords can't be copied across, so plan a friendly email explaining the new login. Keep the old store readable for a while so that your team can look up past orders and answer customer questions about them.",
        "On the day, we place a real order, refund it, and check that the confirmation email, stock count and ad conversion all respond. Then we watch Search Console for missing pages each day until the list is empty."
      ]
    }
  ],
  faqs: [
    { q: "How long does it take to build a Shopify store?", a: "A store on an adapted theme often launches within four to six weeks. Custom sections, migrations and wholesale rules usually stretch that to two or three months. Product data is the thing to start early, since missing photos and measurements hold up more launches than code does." },
    { q: "Can you migrate my WooCommerce store to Shopify?", a: "Yes. We transfer products, customers, order history and reviews, then set up redirects for the old addresses. Passwords, some plugin data and complex product options don't move directly, so we agree replacements beforehand. A trial import shows the gaps while your current shop keeps trading." },
    { q: "Is Shopify good for SEO?", a: "Yes. It handles hosting, sitemaps, SSL and canonical tags well. Its limits are fixed URL folders and filter pages that need care. Most ranking trouble on Shopify comes from thin collection pages, copied supplier descriptions and slow apps, and all of those can be fixed." },
    { q: "Do I need Shopify Plus?", a: "Probably not at first. Plus makes sense when you need custom checkout steps, several regional stores or heavy wholesale features. Standard plans already include Functions through apps, international selling and thank-you page extensions. Write down the specific feature you lack. If you can't name one, stay where you are." },
    { q: "Why don't my Shopify and Google Analytics sales match?", a: "They count differently. Shopify records every paid order, while GA4 misses visitors who decline cookies, block scripts or never reach the confirmation page. A modest gap is normal. A large or sudden one usually means a duplicate pixel, a broken consent banner or a tracking app still using retired script tags." },
    { q: "Can I edit my Shopify store after you build it?", a: "Yes. You can change text, banners, product order and page layouts in the theme editor, because we build with sections. We record a short lesson covering launches, sales and new collections. Code changes are kept in version control, so an accidental edit can be undone." }
  ]
};
