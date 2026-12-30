// The client's copy, as supplied. Markup: blank line = new block, "## " = subheading, "- " and "1. " = lists.

export interface Page {
  label: string;
  title: string;
  body: string;
  cta?: { label: string; href: string };
  accordion?: boolean;
}

export const pages: Record<string, Page> = {
  "our-story": {
    label: "Our Story",
    title: "A World of Fragrance. An Expression of Individuality.",
    body: `At One Agenda Global Market, we believe that fragrance is much more than an accessory. It is an expression of personality, mood, culture and individual style.

Our fragrance collection is inspired by the meeting of two fascinating worlds: the enduring traditions of classic perfumery and the exciting evolution of contemporary fragrance creation.

We celebrate the legendary scents that have stood the test of time while embracing modern compositions that challenge convention and redefine personal fragrance.

Our journey takes us across international fragrance markets, bringing together carefully selected products from established fragrance houses, contemporary brands and the vibrant world of Arabian perfumery.

From the sophistication of European fragrance traditions to the enchanting richness of Middle Eastern scents, we seek to make exceptional fragrance experiences accessible to a wider audience.

We are passionate about helping everyone discover a fragrance that speaks to them.

Because your fragrance should be as distinctive as you are.`,
  },
  philosophy: {
    label: "Our Fragrance Philosophy",
    title: "The Classics Never Fade. The Future Never Stops Creating.",
    body: `Our philosophy is built around three defining fragrance experiences.

## The Legends – Timeless Classics

Some fragrances become icons. They transcend generations, fashion trends and changing tastes.

We celebrate legendary fragrances whose distinctive compositions, memorable character and enduring appeal have earned them a permanent place in the world of perfumery.

For those who appreciate tradition, sophistication and familiar excellence, our classic selections offer an opportunity to rediscover the scents that defined generations.

## The Contemporaries – Modern Fragrance Culture

The world of perfumery continues to evolve.

New fragrance houses, creative perfumers and innovative compositions are introducing exciting interpretations of scent.

Our contemporary collection embraces modern sophistication, fresh expressions, bold combinations and distinctive fragrance personalities.

For the trend-conscious individual who enjoys discovery, experimentation and originality, this is where the excitement begins.

## The Arabian Collection – The Art of Oud and Oriental Perfumery

There is something extraordinarily captivating about Arabian perfumery.

The richness of Oud, the warmth of amber, the sensuality of musk and the complexity of spices create fragrance experiences that are deeply evocative.

Inspired by the heritage of Middle Eastern perfumery, our Arabian-inspired selections celebrate depth, character, richness and remarkable fragrance compositions.

From traditional Oud to modern oriental blends, discover fragrances that leave a lasting impression.`,
  },
  collections: {
    label: "Explore Our Collections",
    title: "A Fragrance for Every Personality. An Experience for Every Occasion.",
    cta: { label: "Shop the collections", href: "/shop" },
    body: `Our collections are carefully organised to make discovering your next favourite fragrance effortless.

## Men's Fragrances

Confident. Sophisticated. Distinctive.

Explore a collection of masculine fragrances ranging from fresh aquatic and citrus compositions to powerful woody, spicy, leathery and oriental scents.

Whether your preference is understated elegance, executive sophistication, athletic freshness or bold evening intensity, discover fragrances that complement your personality.

## Women's Fragrances

Elegant. Enchanting. Unforgettable.

Discover fragrances that celebrate femininity in all its expressions.

From delicate florals and refreshing fruity compositions to sensual vanilla, amber, musk and sophisticated oriental blends, our women's collection offers something for every mood and occasion.

## Unisex Fragrances

Beyond Convention. Beyond Labels.

Some fragrances are simply too beautiful to be confined to traditional categories.

Explore sophisticated compositions designed to be enjoyed by anyone who appreciates exceptional fragrance.

Discover the fascinating interplay of Oud, musk, woods, spices, citrus and other distinctive notes.

## Oud & Arabian Perfumes

Experience the richness of Arabian fragrance culture.

Explore traditional and contemporary interpretations of Oud, Bakhoor-inspired scents, amber, musk and oriental compositions.

For those who appreciate depth, warmth and character, these fragrances offer a distinctive sensory experience.

## Everyday Fragrances

Freshness and confidence for every day.

Discover versatile fragrances suitable for the office, casual outings, travel and everyday personal grooming.

## Luxury & Special Occasion Fragrances

Some moments deserve something extraordinary.

Explore sophisticated and distinctive fragrances suited to celebrations, formal occasions, romantic evenings and memorable experiences.

## Discovery & Gifting

Not sure which fragrance to choose?

Explore selected fragrance sets, gift collections and discovery options where available.

Whether you are treating yourself or surprising someone special, we make fragrance gifting an enjoyable experience.`,
  },
  notes: {
    label: "The Fragrance Experience",
    title: "Find the Notes That Speak to You.",
    body: `Every fragrance tells a story through its composition.

Understanding fragrance notes can help you discover scents that complement your personality and preferences.

## Top Notes

The first impression.

These are the initial scents you experience when applying a fragrance. They are often fresh, light and vibrant, introducing the fragrance's character.

Common examples include citrus, bergamot, lemon, lavender and fresh aromatic notes.

## Heart Notes

The personality of the fragrance.

As the top notes settle, the heart of the fragrance emerges. Floral, fruity, spicy and aromatic compositions often define this stage.

## Base Notes

The lasting impression.

These notes provide depth, warmth and character. Common examples include Oud, amber, musk, vanilla, sandalwood, cedarwood and patchouli.

The combination of these three layers creates the fragrance experience that makes every scent unique.`,
  },
  commitment: {
    label: "Our Commitment",
    title: "Quality. Choice. Confidence.",
    body: `At One Agenda Fragrances, we understand that purchasing perfume is a personal experience.

We are committed to building a collection that reflects variety, quality and value.

Our sourcing approach focuses on working with established distributors and reputable fragrance suppliers to bring customers an exciting selection of products.

We place emphasis on:

- Carefully selected fragrance collections.
- A diverse range of classic and contemporary brands.
- Arabian and international fragrance selections.
- Clear product descriptions and fragrance information.
- Transparent pricing.
- Responsive customer service.
- Convenient online ordering and delivery.

We also believe customers deserve confidence in what they purchase. Product descriptions, brand identification, fragrance concentration and packaging details will be presented as accurately as possible.

Our ambition is simple: to make discovering and purchasing your favourite fragrance a delightful experience.`,
  },
  "how-to-order": {
    label: "How to Place an Order",
    title: "Shopping Made Simple.",
    cta: { label: "Start shopping", href: "/shop" },
    body: `We have designed a straightforward ordering process.

## Step 1: Explore Our Collection

Browse our online fragrance catalogue and discover the collections that interest you.

## Step 2: Select Your Fragrance

Click on your preferred product to view its description, fragrance profile, available sizes and price.

## Step 3: Add to Cart

Select your preferred quantity and add the product to your shopping cart.

You can continue shopping or proceed directly to checkout.

## Step 4: Checkout

Review your selected products, confirm quantities and proceed to checkout.

Provide your delivery details, including:

- Full name.
- Contact telephone number.
- Email address.
- Delivery location.
- Preferred delivery instructions, where applicable.

## Step 5: Select Your Payment Method

Choose from the available payment options displayed at checkout.

These may include:

- Mobile money.
- Debit and credit cards.
- Approved digital payment options.
- Other payment arrangements where available.

## Step 6: Confirm Your Order

Review your order summary, delivery details and total amount payable.

Once confirmed, you will receive an order acknowledgement through your registered contact details.

## Step 7: Sit Back and Await Delivery

Our team will process your order, prepare it for dispatch and keep you informed of its delivery progress.

Your next fragrance experience is only a few steps away!`,
  },
  delivery: {
    label: "Delivery & Fulfilment",
    title: "From Our Collection to Your Doorstep.",
    body: `We believe convenience should be part of the fragrance experience.

One Agenda Fragrances is committed to providing a dependable delivery service that makes shopping online easy and accessible.

Our delivery arrangements will cover designated locations within our operating markets, with the intention of progressively expanding our reach.

## How Delivery Works

1. Your order is received and confirmed.
2. Product availability is verified.
3. Your items are carefully checked and packaged.
4. The order is handed over to our delivery partner or dispatched through our fulfilment arrangements.
5. You receive an update on your delivery status.
6. Your order is delivered to the address provided.

## Delivery Information

Delivery charges, estimated delivery times and service coverage will be displayed during checkout or communicated before order confirmation.

Customers will be informed if a product is unavailable or if there are any delays affecting fulfilment.

For bulk purchases, corporate orders and special delivery arrangements, customers may contact our sales team directly.`,
  },
  returns: {
    label: "Returns, Exchanges & Customer Care",
    title: "Your Confidence Matters.",
    cta: { label: "Contact us", href: "/contact" },
    body: `We want every customer to enjoy a positive shopping experience.

If an order arrives damaged, incorrect or defective, please contact our customer service team within 48 hours of delivery, providing your order reference and supporting photographs where applicable.

Our team will review the matter and advise on the appropriate resolution in accordance with our returns and exchange policy.

For hygiene and product-safety reasons, opened or used perfumes and personal care products may not qualify for returns simply because of a change of preference.

Products must be returned in accordance with our published policy and applicable consumer protection requirements.

We encourage customers to review product descriptions carefully before completing their purchases.

## Need assistance?

Our customer support team is available to help with product enquiries, order tracking, delivery arrangements and other shopping-related questions.`,
  },
  wholesale: {
    label: "Corporate, Bulk & Distributor Enquiries",
    title: "More Than Personal Shopping.",
    cta: { label: "Contact our business development team", href: "/contact" },
    body: `We recognise that fragrance is also an exciting commercial and gifting opportunity.

One Agenda Global Market welcomes enquiries from:

- Corporate organisations.
- Retail outlets.
- Beauty and cosmetics businesses.
- Gift shops.
- Hospitality establishments.
- Independent retailers.
- Wholesale and distribution partners.

We are interested in developing mutually beneficial relationships with reputable manufacturers, authorised distributors, wholesalers and retail partners.

Whether you are sourcing fragrances for your business, purchasing corporate gifts or exploring a distribution opportunity, we welcome the conversation.

For wholesale, bulk purchases and partnership enquiries, contact our business development team.`,
  },
  faq: {
    label: "Frequently Asked Questions",
    title: "Frequently Asked Questions",
    accordion: true,
    body: `## Are your fragrances original?

We are committed to sourcing genuine branded products through reputable supply channels. Product origin and brand details will be represented transparently. We do not intend to misrepresent imitation, inspired or unbranded products as original designer fragrances.

## Do you sell both classic and contemporary fragrances?

Absolutely. Our collection brings together legendary fragrances, established international brands, contemporary compositions and Arabian-inspired selections.

## Do you stock Oud perfumes?

Yes. Oud and Arabian-inspired fragrances are an important part of our fragrance offering, subject to availability.

## Do you sell men's and women's perfumes?

Yes. We offer men's, women's and unisex fragrance selections.

## Can I purchase a fragrance as a gift?

Certainly. Explore our gift selections or contact our team for assistance with suitable fragrance choices and gift arrangements.

## Can I order several products at once?

Yes. You can add multiple products to your shopping cart and complete your purchase in one transaction.

## Do you deliver outside your immediate operating area?

Delivery coverage depends on the destination and the available fulfilment arrangements. Please check the delivery information at checkout or contact our team.

## How can I track my order?

Order updates will be communicated through the contact details supplied during checkout, subject to the available tracking arrangements.

## Can I make bulk purchases?

Yes. We welcome bulk and corporate purchase enquiries. Contact our team for pricing and availability.`,
  },
  contact: {
    label: "Contact Us",
    title: "Let's Find Your Signature Fragrance.",
    body: `Have a question? Looking for a particular fragrance? Need assistance choosing a gift?

We would love to hear from you.

## One Agenda Global Market

Fragrances & Personal Luxury

For product enquiries, order assistance, corporate purchases and distribution opportunities, please get in touch.`,
  },
};
