# Carbon Credit Registry

A dashboard for managing and viewing carbon credits, built with React, TypeScript, and Tailwind CSS.

## Getting Started

```bash
pnpm install
pnpm run dev
```

## Design Decisions

### How did I decide what to show on the main page vs details?

I spent a while thinking about what someone would actually want to see when they first open this app. The main table has just the basics you need to scan through credits quickly - project name, vintage, status, and the ID. These are the fields that help you find what you're looking for without getting overwhelmed.

Everything else goes on the details page. That's where I put the project type, location, certificate preview, and all the extra context. I figured people would want to browse first, then dig deeper into specific credits they care about. It's like the difference between looking at file names in a folder vs opening a file to read it.

### What design choices did I make to keep it clean?

I tried to keep things simple and not go overboard with colors or fancy styling. The status indicators are green for active and gray for everything else. I used monospace font for the credit IDs since they're technical identifiers, and kept the regular text readable with good contrast.

Spacing was important too. I made sure there's enough padding between table cells and around the cards so nothing feels cramped. The search bar is prominently placed but not huge, and the bulk actions only show up when you actually select something. I wanted it to feel organized without being boring.

### If the system had 10,000 credits, how would I keep the dashboard fast?

#### Use a Database instead of sending JSON file

I would upload the data to a database to make pagination and lazy loading easier.

#### Pagination

With that many credits, I'd definitely need to add pagination. Rendering 10,000 table rows at once would be a disaster for performance. I'd probably start with 50 credits per page and let people choose different page sizes.


#### Debouncing Search

I'd also need to debounce the search so it's not filtering on every keystroke with such a large dataset. Maybe add a small delay so it only searches after someone stops typing.


#### Lazy Loading

For the details pages and certificate generation, I'd load those on-demand instead of preparing everything upfront. No point in generating certificate HTML for credits people aren't looking at. Virtual scrolling using react window could help too if people really wanted to scroll through everything instead of using pagination.
