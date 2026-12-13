# radolex-webpage

Personal site of Oleksandr Radchenko. Astro, static output, one serif family (Literata).

```
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check and build to dist/
```

- Site details (name, email, links, URL): `src/config.ts`
- Projects: `src/content/projects/*.mdx` (`order` sets position, first four show on the home page)
- Writing: `src/content/writing/*.mdx`. The Writing link appears in the nav once one post has `draft: false`.
- Styles and colours: `src/styles/global.css`

Originally based on the [Case](https://github.com/erlandv/case) Astro theme (MIT).
