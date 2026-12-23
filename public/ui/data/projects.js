const sector = (slug, title, description, task, project, solution, accent, addon) =>
  ({ slug, title, description, task, project, solution, accent, addon });

export const industries = [
  sector('salons', 'Salons & barbers', 'Modern salon websites that help customers explore treatments, meet stylists and request appointments.', 'Explore the salon website', 'salon-booking', 'bookings', '#924858', 'Keep your service pages and add a booking link to each treatment, so every request arrives with the service, stylist and time.'),
  sector('cafes', 'Cafés & restaurants', 'Beautiful hospitality websites with interactive menus, food photography and table enquiry experiences.', 'Explore the café website', 'daybreak-cafe', 'menus', '#89552e', 'Give your existing menu a direct mobile link. Add a group dining enquiry alongside your current reservations.'),
  sector('therapy-practices', 'Clinics & therapists', 'Welcoming practice websites that explain services clearly and make the first appointment enquiry simple.', 'Explore the practice website', 'stillwater', 'bookings', '#3e6f67', 'Add a focused appointment request to your current service pages. A practice can choose which fields its team needs.'),
  sector('fitness-studios', 'Gyms & movement studios', 'Energetic fitness websites with class timetables, coach profiles, memberships and trial-session requests.', 'Explore the gym website', 'kinetic-yard', 'bookings', '#595e31', 'Embed a trial-class chooser next to your existing timetable and manage the capacity for each class.'),
  sector('education', 'Tutors & learning centres', 'Education websites that help families compare subjects, plan lessons and request a trial.', 'Explore the tutoring website', 'brightpath', 'bookings', '#465e84', 'Add trial-lesson requests to your course pages. Each request can carry the subject and level into your teaching schedule.'),
  sector('hospitality', 'Hotels & homestays', 'Hospitality websites that help guests discover rooms, plan stays and prepare booking requests.', 'Explore the homestay website', 'casa-neem', 'bookings', '#7c6631', 'Keep your room gallery and add a date enquiry for families, retreats or group stays.'),
  sector('creatives', 'Photographers & creatives', 'Immersive portfolio websites with project galleries, service information and structured creative enquiries.', 'Explore the photography website', 'frame-field', 'portfolios', '#5f5181', 'Add a brief builder beneath your gallery so each enquiry arrives with the format, setting and intended use.'),
  sector('events', 'Venues & event teams', 'Elegant venue websites with space galleries, capacity planning and interactive event estimates.', 'Explore the venue website', 'hall-eleven', 'quotes', '#844d52', 'Add a package estimator to your venue pages. Send the guest count and preferred setup to your team.'),
  sector('home-services', 'Home services & trades', 'Service websites that let customers describe the property, choose a package and see a clear estimate.', 'Explore the home-services website', 'brightnest', 'quotes', '#456856', 'Link a quote form to each service page, then carry accepted work into job tracking and invoices.'),
  sector('retail', 'Shops & boutiques', 'Editorial shop websites with filtered catalogues, product details and enquiries about an exact piece.', 'Explore the boutique website', 'loom-lane', 'catalogs', '#8b583f', 'Add filters and product enquiries to your existing catalogue. Use the same item references in stock and billing tools.'),
  sector('automotive', 'Automotive businesses', 'Automotive websites with service packages, vehicle-specific pricing and drop-off enquiries.', 'Explore the detailing website', 'gloss-lab', 'quotes', '#375c70', 'Add an estimate builder or test-drive enquiry alongside your current service and model pages.'),
  sector('pet-care', 'Pet care & boarding', 'Warm boarding websites that help owners choose a suite, share their pet’s needs and plan a stay.', 'Explore the boarding website', 'wagtail-lodge', 'bookings', '#885041', 'Attach a boarding enquiry to the accommodation page and let returning owners request their usual stay.'),
  sector('professionals', 'Consultants & advisers', 'Professional practice websites that present expertise and turn a question into a structured consultation brief.', 'Explore the advisory website', 'northline', 'portfolios', '#505f80', 'Add consultation briefs or a document checklist to the contact flow on your current site.'),
  sector('wholesale', 'Manufacturers & wholesalers', 'B2B websites with product specifications, material options, volume pricing and quotation requests.', 'Explore the packaging website', 'mill-crate', 'catalogs', '#566954', 'Connect a request-for-quotation form to each product specification and keep the chosen SKU with the enquiry.'),
  sector('other-businesses', 'Other businesses', 'Websites and business tools designed around the one task your customers or team need to complete.', 'Find the right solution', 'studio-billing', 'billing', '#715b83', 'Start with one task your current site leaves to phone calls or spreadsheets. We can build that single step first.')
];

// What a project is. This drives browsing, filters and labels; who owns it or where it runs does not.
export const kinds = {
  website: { plural: 'Websites', label: 'Website' },
  product: { plural: 'Apps & products', label: 'Digital product' },
  tool: { plural: 'Business tools', label: 'Business tool' }
};
// How a project operates today, shown on its case page. Live external sites need no note.
export const statusNotes = {
  live: '',
  beta: 'The apps are in a small beta. The website is live.',
  local: 'This website runs in the visitor’s browser. Requests are prepared and kept on their own device and are not sent to a business. Business details, people, prices and availability are illustrative.',
  tool: 'This tool runs in the browser. Invoices are kept in the current tab, customers and prices are illustrative, and no payment is taken.',
  showcase: 'The vehicle and its figures are fictional. Nothing on the site is for sale.',
  template: 'A reusable template. It ships with sample content to replace with your own.'
};
// `site` is set only for projects hosted elsewhere. Everything else is hosted here at /site/<slug>;
// its earlier /demo/<slug> address (previewUrl) redirects to the same page.
const project = ({ slug, site, image, ownership = 'studio', badge, status, action, ...rest }) => {
  const hosted = !site;
  return {
    slug, ...rest, ownership, hosted,
    badge: badge || (ownership === 'client' ? 'Client work' : rest.kind === 'website' ? 'Website design' : ''),
    status: status || (hosted ? 'local' : 'live'),
    url: site || '/site/' + slug,
    previewUrl: hosted ? '/demo/' + slug : '',
    image: '/assets/' + (hosted ? 'screen-' + slug : image) + '.webp',
    action: action || 'View website'
  };
};
export const labelOf = p => p.badge || kinds[p.kind].label;

// In collection order: the flagship first, Ledger Desk last.
export const projects = [
  project({ slug: 'sidekick', title: 'Sidekick', kind: 'product', category: 'Apps for Mac & Android', badge: 'Flagship product', status: 'beta', site: 'https://sidekickapp.in/', image: 'sidekick', industry: 'other-businesses', action: 'Visit Sidekick',
    description: 'Our flagship product: an Android and Mac app pair that mirrors your phone, answers notifications and moves files over your own Wi-Fi.',
    role: 'We designed and built Sidekick: the Mac app, the Android app and the website that presents them. The two devices connect directly over your own network, with no cloud and no account.',
    steps: ['Install both apps and pair once by scanning a QR code.', 'Mirror the phone, reply to notifications, and share files and the clipboard from the Mac.', 'Read the limits, roadmap and setup guide on the website, then request the beta.'] }),
  project({ slug: 'daybreak-cafe', title: 'Daybreak Café', kind: 'website', category: 'Menu & reservations', industry: 'cafes',
    description: 'A complete café website featuring an interactive 39-item menu, dietary filters, individual dish pages, photography galleries and reservation enquiries.',
    role: 'We designed and built the full website around three everyday questions: what to order, whether it suits my diet, and how to ask for a table.',
    steps: ['Open the menu, search it or filter it by diet.', 'Choose a dish to see its photo, ingredients, allergens and pairings.', 'Fill in a table or group request and review it before saving it on your device.'] }),
  project({ slug: 'salon-booking', title: 'Studio Forma', kind: 'website', category: 'Booking system', industry: 'salons',
    description: 'A premium salon website featuring service discovery, stylist selection, treatment pricing and an intuitive appointment enquiry experience.',
    role: 'We designed and built a hair-studio website that starts from the look: visitors browse cuts and colour, meet the stylist behind each one and carry that choice into an appointment request.',
    steps: ['Browse the lookbook or the menu and set a hair length to see the price.', 'Choose a stylist, a day and a time that fits the service.', 'Review the appointment request and save it on your device.'] }),
  project({ slug: 'manakar', title: 'Manakar', kind: 'website', category: 'Practice website', ownership: 'client', site: 'https://www.manakar.in/', image: 'therapy', industry: 'therapy-practices',
    description: 'A clinical psychology practice website in Pune with service information, the practitioner’s approach and appointment requests.',
    role: 'We built the practice website for a clinical psychologist in Pune. The live site credits Chetan in its footer.',
    steps: ['Read the practitioner introduction and explore the services.', 'Open the appointment section to see how the practice takes enquiries.', 'The request form includes service, preferred date and preferred time.'] }),
  project({ slug: 'casa-neem', title: 'Casa Neem', kind: 'website', category: 'Booking system', industry: 'hospitality',
    description: 'A boutique hospitality website featuring accommodation discovery, room galleries, stay planning, guest capacity checks and booking enquiries.',
    role: 'We designed and built a homestay website where a guest can choose a room, see whether it fits everyone and know the nightly total before they write to the host.',
    steps: ['Set dates and guests once, then compare rooms, rates and sleeping capacity.', 'Open a room to see its gallery, facilities and nightly price.', 'Add breakfast or a pickup, review the itemised total and save the stay enquiry.'] }),
  project({ slug: 'hall-eleven', title: 'Hall Eleven', kind: 'website', category: 'Event estimates', industry: 'events',
    description: 'A Pune event venue website with room layouts, menus and a live estimate that carries into a date enquiry.',
    role: 'We designed and built a venue website for planners who want a realistic number before they book a walkthrough.',
    steps: ['Compare banquet, theatre and cocktail setups with their capacities.', 'Choose a menu and change the guest count to see the estimate update.', 'Carry the estimate into a date enquiry, add extras and save it.'] }),
  project({ slug: 'brightnest', title: 'Brightnest', kind: 'website', category: 'Service quotes', industry: 'home-services',
    description: 'A home-services website with customizable cleaning packages, property-based pricing and service enquiries.',
    role: 'We designed and built a home-services website so a customer sees the price before anyone visits, and the enquiry holds every detail that changes it.',
    steps: ['Check the neighbourhood and compare the cleaning packages.', 'Describe the property, choose a clean and add extras.', 'Pick a regular plan and arrival window, then save the visit request.'] }),
  project({ slug: 'kinetic-yard', title: 'Kinetic Yard', kind: 'website', category: 'Classes & memberships', industry: 'fitness-studios',
    description: 'A modern fitness studio website featuring training programs, class discovery, membership information and trial-session requests.',
    role: 'We designed and built a gym website so a newcomer can find a class at the right level, meet the coach and request a free trial without messaging the front desk.',
    steps: ['Browse the weekly timetable by day and training goal.', 'Meet the coaches and compare memberships by billing period.', 'Choose a class with space and save a trial request.'] }),
  project({ slug: 'brightpath', title: 'Brightpath Tutors', kind: 'website', category: 'Lesson planning', industry: 'education',
    description: 'An education website for students and parents with a subject library, practice lessons, learning plans and trial lesson requests.',
    role: 'We designed and built a tutoring website for parents who want to know the time, the format and the monthly fee before the first lesson.',
    steps: ['Choose a subject and grade, then try a practice question.', 'Pick centre or online lessons and how many each week.', 'Choose a trial time, see the monthly plan and save the request.'] }),
  project({ slug: 'wagtail-lodge', title: 'Wagtail Lodge', kind: 'website', category: 'Booking system', industry: 'pet-care',
    description: 'A premium pet boarding website with accommodation discovery, pet-specific requirements and personalized stay enquiries.',
    role: 'We designed and built a boarding website that collects what a lodge needs before it can say yes: the pet, the suite, the dates and the vaccination card.',
    steps: ['Tour the lodge and compare suites and capacity.', 'Share the pet’s size and dates, and see which suites fit.', 'Add extras, confirm vaccinations and save the stay enquiry.'] }),
  project({ slug: 'stillwater', title: 'Stillwater Practice', kind: 'website', category: 'Appointment enquiries', industry: 'therapy-practices',
    description: 'A welcoming counselling practice website designed around service discovery, accessible information and a streamlined appointment enquiry experience.',
    role: 'We designed and built a practice website that makes the first step feel quiet and safe: a few choices, a first name and a clear note about what happens next.',
    steps: ['Read what a first session is like and compare services and fees.', 'Pick in-person or video and a preferred time.', 'Share a first name, read the safety note and save the request.'] }),
  project({ slug: 'frame-field', title: 'Frame & Field', kind: 'website', category: 'Portfolio website', industry: 'creatives',
    description: 'An editorial photography studio website combining project stories, creative services, package pricing, a studio journal and a photography project enquiry experience.',
    role: 'We designed and built a photography studio website where a client can move from a picture they like to a brief the photographer can quote on.',
    steps: ['Filter the portfolio and open a project story.', 'Compare packages and extras to build an indicative estimate.', 'Prepare a shoot brief to copy, download or keep on your device.'] }),
  project({ slug: 'loom-lane', title: 'Loom & Lane', kind: 'website', category: 'Product catalogue', industry: 'retail',
    description: 'An editorial boutique website with product discovery, catalogue filters, product details and shopping enquiries.',
    role: 'We built a handloom boutique website where a shopper can discover the collection, check the fit and prepare an enquiry for a shop hold or delivery.',
    steps: ['Filter the collection and open a piece.', 'Pick an available size and colour, or check the size guide.', 'Prepare a draft for one piece or the full bag, then copy or download it.'] }),
  project({ slug: 'gloss-lab', title: 'Gloss Lab', kind: 'website', category: 'Service quotes', industry: 'automotive',
    description: 'A premium automotive detailing website with service packages, vehicle customization and interactive pricing estimates.',
    role: 'We designed and built a detailing website so a driver can price a detail to the rupee and the workshop knows the car before it arrives.',
    steps: ['Compare treatments and reveal the finish with the interactive slider.', 'Choose a vehicle size, paint condition, package and add-ons.', 'Pick a drop-off time, review the price and save the request.'] }),
  project({ slug: 'northline', title: 'Northline Advisory', kind: 'website', category: 'Consultation briefs', industry: 'professionals',
    description: 'A professional advisory website featuring decision memos, consultation information and structured consultation briefs.',
    role: 'We designed and built an advisory website so the first meeting starts with the question already written down and the right amount of time requested.',
    steps: ['Read a decision memo and mark the agenda items that apply.', 'Write the question, set the urgency and list the documents.', 'Choose a consultation length and save the brief.'] }),
  project({ slug: 'mill-crate', title: 'Mill & Crate', kind: 'website', category: 'Product catalogue', industry: 'wholesale',
    description: 'A B2B packaging website featuring product specifications, material configuration, quantity-based pricing and quotation requests.',
    role: 'We designed and built a packaging website so a buyer can specify a box, see volume breaks and prepare a request the estimating team can quote straight away.',
    steps: ['Search the catalogue and compare specifications.', 'Set board, size, print and quantity to see the unit price and lead time.', 'Collect items in the RFQ basket or save a quotation request.'] }),
  project({ slug: 'nukkad-naai', title: 'Nukkad Naai', kind: 'website', category: 'Brand experience', ownership: 'client', site: 'https://nukad-nai.vercel.app/', image: 'nukkad', industry: 'salons',
    description: 'A barbershop radio website built around an illustrated street corner and a working music player.',
    role: 'We built a barbershop radio website for Nukkad Naai that gives the business its own character online.',
    steps: ['Enter the corner barbershop setting.', 'Play, pause and skip tracks in the radio.', 'Continue listening on Spotify or YouTube Music.'] }),
  project({ slug: 'laptop-buy-guide', title: 'LaptopBuyGuide', kind: 'product', category: 'Product discovery', site: 'https://laptop-buy-guide-v1.vercel.app/', image: 'catalog', industry: 'retail', action: 'Open LaptopBuyGuide',
    description: 'An interactive laptop discovery platform that helps buyers compare products based on budget, specifications and intended use.',
    role: 'We built a comparison product that organizes laptops around the buyer’s needs. The same approach suits any catalogue with many similar products.',
    steps: ['Set a budget and choose a use such as study, gaming or business.', 'Narrow the list by release year and specifications.', 'Compare a shorter, more relevant list and follow a product to its shop.'] }),
  project({ slug: 'velluto-gt', title: 'Velluto GT', kind: 'website', category: 'Product storytelling', status: 'showcase', site: 'https://velluto-gt.vercel.app/', image: 'auto', industry: 'automotive',
    description: 'A cinematic automotive website showcasing product storytelling through immersive imagery, motion and interactive visual presentation.',
    role: 'We designed and built a product reveal told through motion and detail, with a fictional coachbuilt grand tourer as its single subject.',
    steps: ['Drag or scroll to reveal the car beneath its sheet.', 'Move through the form, cabin and engine chapters.', 'Finish on the specification and private-viewing sections.'] }),
  project({ slug: 'pocket-portfolio', title: 'Pocket Portfolio', kind: 'product', category: 'Portfolio template', status: 'template', site: 'https://github.com/chetanpujari5105/pocket-portfolio-template', image: 'pocket', industry: 'creatives', action: 'View the template',
    description: 'An interactive portfolio template that presents professional work, services and contact information through a mobile-inspired interface.',
    role: 'We built a reusable portfolio for people who want an interactive way to present their work. Its content lives in a small set of files, with a setup guide for personalizing it.',
    steps: ['Unlock the phone and open the home screen.', 'Browse projects, services, reviews and contact as apps.', 'Replace the content files to make it your own.'] }),
  project({ slug: 'studio-billing', title: 'Ledger Desk', kind: 'tool', category: 'Business software', status: 'tool', industry: 'home-services', action: 'Open the invoicing tool',
    description: 'An interactive invoicing tool featuring customer selection, editable line items, automatic calculations, invoice management and printable billing records.',
    role: 'We designed and built an invoicing tool for owners who prepare an estimate or invoice across multiple line items and need a printable record.',
    steps: ['Choose a customer and add line items.', 'Adjust quantities, discount and currency and review the total.', 'Issue the invoice, open it in the register and print it.'] })
];

export const solutions = [
  {slug:'bookings', title:'Appointments & bookings', description:'Turn interest into a specific request. Visitors choose the service, person, date and time, so your team starts with the details it needs.', industries:['salons','therapy-practices','fitness-studios','education','hospitality','pet-care'], projects:['stillwater','wagtail-lodge','brightpath','kinetic-yard','casa-neem','salon-booking','manakar']},
  {slug:'menus', title:'Menus & dining enquiries', description:'Make every dish easy to find on a phone and give guests a short route from the menu to a table or group enquiry.', industries:['cafes','hospitality','events'], projects:['daybreak-cafe']},
  {slug:'portfolios', title:'Portfolio websites', description:'Present your best work with the care it deserves and give interested clients a clear way to start a project.', industries:['creatives','professionals','automotive'], projects:['northline','frame-field','pocket-portfolio','velluto-gt','nukkad-naai']},
  {slug:'catalogs', title:'Catalogues & product discovery', description:'Help buyers narrow a range, compare specifications and enquire about the exact product they want.', industries:['retail','wholesale','automotive'], projects:['mill-crate','loom-lane','laptop-buy-guide']},
  {slug:'quotes', title:'Quotes & estimates', description:'Show a clear price early. Customers make the choices that change the cost and your team receives a brief it can act on.', industries:['events','home-services','automotive','wholesale'], projects:['gloss-lab','brightnest','hall-eleven','studio-billing']},
  {slug:'billing', title:'Invoicing & billing', description:'Give your team one place to choose items, check totals and issue a printable invoice.', industries:['home-services','retail','professionals','other-businesses'], projects:['studio-billing']}
];

