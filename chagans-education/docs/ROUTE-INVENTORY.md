# Reference coverage and implemented routes

The public reference sitemap and menus were inspected, including college listing pages, individual college profile sections, courses, cities, blogs, admission paths, and dashboard sidebar destinations. Exact private records, source code, protected account content, and unknown or unlinked live routes were not available. The original implementation below covers the observed public **route families**, not a visual clone of another organisation's website or a copy of its database. Data-backed pages are generated from the local catalogue; the public HTML sitemap lists each implemented canonical public URL.

| Reference area | Implemented routes |
|---|---|
| Homepage, college directory | /, /college, /colleges |
| City and location | /cities, /college-search-by-location/:city, /college/:city; aliases for Bangalore, Allahabad, Gurgaon |
| Programme and discipline search | /college/:programme, /college/:category, filters via URL query |
| College profile | /college-info/:college-id, and /overview, /courses, /gallery, /reviews, /faqs, /admission, /brochure, /placements; alias /college-details/:id |
| College profile actions | Save (signed-in), compare (up to 3), apply, brochure download, print/PDF, review |
| Course guide | /course, /course/:category, /course/:category/:course, /courses/:course |
| Entrance exams | /exam, /exam/:exam-id; official website links |
| Scholarships | /scholarship, /scholarship/:id, /scholarship/:id/apply |
| Blogs | /blogs, /blogs/:original-article-slug; search and category |
| Videos | /videos, /videos/:id; local silent MP4 playback |
| Online, dual degree & free pathways | /online-courses, /dual-degree, /free-courses, /learning/:id, /learning/:id/lesson/:number |
| Guided advisor | /ai, /advisor; three steps and rule-based recommendations |
| Application flows | /admission, /admission/:college-id, /direct-admission, /direct-admission/:college-id, /common-application-form, /apply |
| Track application | /caf-details, /caf-details/:reference |
| Compare | /compare |
| Account | /register, /login, /forgot-password (local support request) |
| Student dashboard | /user-dashboard and /user-dashboard/dashboard, /my-college, /enquiry, /update, /change-password, /popular-college, /news-letter, /payments, /learning, /scholarships, /logout |
| Admin | /admin, /admin/overview, /admin/applications, /admin/inquiries, /admin/students, /admin/colleges, /admin/colleges/new, /admin/colleges/:id, /admin/courses, /admin/courses/new, /admin/courses/:id, /admin/scholarships, /admin/reports, /admin/payments, /admin/newsletters |
| Informational | /about, /contact, /help, /report, /privacy-policy, /terms-and-conditions, /refund-policy, /copyright, /image-credits |
| Sitemap and SEO | /sitemap, /sitemap.xml, /robots.txt; route-specific metadata, SSR and 404 |

## Where to check the full URL list

Start the application and visit http://localhost:3000/sitemap. The page is searchable. The exact list of canonical public paths is also returned by allPublicPaths() in client/src/utils/routes.js. The project includes 1,061 public generated URLs at the bundled catalogue size (not 1,061 individually duplicated source files).

Private pages use role checks and noindex rules. Blog slug IDs and fictional college IDs are intentionally different from the reference. The reference's private backend, external payment mechanism, college records and timestamp-based article IDs are not copied.
