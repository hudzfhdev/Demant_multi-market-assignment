# Take Home Assignment - Multi Market Commerce
## How to run the app
- Make sure to clone this git repo
- Proceeds to run these following scripts
```bash
npm run dev # for development
npm run test # for run tests
npm run build # bundle the app
```

## Caching strategy in Products page
- Enable `cacheComponent` feature in the latest Nextjs for more granular caching, this allows me to cache the function that responsible with fetching products list (function-level)
- Reason I chose this strategy because most of the cases, caching the data layer itself is more than enough and also it is more consistent and predictable.
- In this case, I chose to revalidate the cache after 3 hours since the data itself not changing at all. So setting the revalidate time in very long hours interval should get the job done.

## Auditing Production Build
- I made sure to bundle the app first by running `pnpm run build`
- I am measuring the product list before and after filter is applied to the list.

#### Before applying filter
<img width="377" height="518" alt="Screenshot 2026-12-13 230835" src="https://github.com/user-attachments/assets/695b8602-f63b-4bef-ab78-6fbc98db1fff" />

<img width="383" height="256" alt="Screenshot 2026-12-13 230847" src="https://github.com/user-attachments/assets/dff85cf3-05b8-42e2-b6ab-9c426b46baed" />

#### After filter applied
<img width="379" height="508" alt="Screenshot 2026-12-13 230917" src="https://github.com/user-attachments/assets/7fe53256-1086-4f50-bcb8-6c89c2a44ebb" />
<img width="380" height="257" alt="Screenshot 2026-12-13 230928" src="https://github.com/user-attachments/assets/63a2b794-b8c8-4a9f-995a-157b090272fb" />

## My takes on this assignment (OPTIONAL TO READ :D)
- I had fun working on this assignment, I'm fairly new to NextJS, I hope the reviewers are not too harsh with my codebase :D
- I actually learn few web fundamental concepts especially the web accessibilities and also SEO strategy that are new to me :D thank you for the opportunities.
