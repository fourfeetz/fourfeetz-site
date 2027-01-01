# Pet Picks affiliate operations

The Korean landing path is /ko/store/pet-picks and English is /store/pet-picks. The store navigation links to both. Use the Korean page in Korean social profiles and add channel-specific standard UTM attribution as needed.

The initial cards use direct, non-affiliate product URLs obtained from Coupang's BITE ME and Dr. Felis brand shops. Product pages, current availability and product eligibility must be checked in Coupang Partners before monetization. The page intentionally makes no current price, tested-performance, or stock claims, uses category icons (not unlicensed product images), and discloses ordinary links.

After the owner has an active Coupang Partners account and the site is registered as an activity channel, obtain the specific product links directly from that account and set these Vercel production variables (then deploy):
- COUPANG_PICK_LED_URL
- COUPANG_PICK_PADS_URL
- COUPANG_PICK_TUNNEL_URL
- COUPANG_PICK_CUSHION_URL

Only standard HTTPS link.coupang.com/a/ links are accepted; invalid/missing values retain the ordinary link and no commission claim. Do not use YouTube Shopping links here. Preserve product/variant matching. When a valid affiliate URL is configured, the site displays an up-front affiliate disclosure and marks that link rel=sponsored.

On-click GA events use pet_pick_outbound_click with item_id, merchant, affiliate, and language. Do not treat clicks as sales; reconcile paid transactions and commissions in the Partners report. Do not automatically redirect visitors.

The merchant sections are separate. Naver's existing creator-shop link belongs only in the Naver Shopping Connect section and records merchant=naver. Coupang cards remain in the Coupang section and use merchant=coupang. Match affiliate URLs by product slug, never by array position. Do not publish a product name, photo, or variant against an unconfirmed destination.

Five owner-supplied affiliate URLs redirect to distinct Coupang products with the owner’s partner tag. Product pages denied detail access. The owner supplied five product-detail screenshots in link order; the names and options are based on those screenshots. Current price and availability are not claimed. Four actual product thumbnails are sourced from the official affiliate banner redirects by matching both product ID and item ID; one duplicate DOGSLAB banner was supplied, so the LIKALIKA image remains pending. Only the exact merchant thumbnail URL is displayed, not the remote iframe or script.
