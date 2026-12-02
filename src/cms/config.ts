// Sveltia CMS configuration, served at /admin/. Every save in the editor is
// a commit to `master`, which triggers the Pages workflow to rebuild the site.
// Fields mirror the content schemas in src/content.config.ts: keep both in sync.
import type { CmsConfig } from '@sveltia/cms'

// Paths are relative to the edited file (src/content/<collection>/...), so the
// stored values are the ../../assets/... paths Astro's image() schema expects.
const BLOG_MEDIA = '../../assets/blog'
const HOME_MEDIA = '../../assets/home'
const PROJECTS_MEDIA = '../../assets/projects'
// Site settings live in src/data/site.json, one level up from src/assets/;
// src/lib/site-images.js resolves these paths at build time.
const SITE_MEDIA = '../assets/site'

export function cmsConfig(siteUrl: string): CmsConfig {
  return {
    load_config_file: false,
    app_title: 'hryshchenko - admin',
    site_url: siteUrl,
    backend: {
      name: 'github',
      repo: 'h0pers/hryshchenko-blog',
      branch: 'master',
      // Sign in with a fine-grained personal access token (Contents: read and
      // write on this repository only); GitHub OAuth would need a proxy server.
      auth_methods: ['token'],
    },
    // Leave empty optional fields out of the frontmatter: the Astro schemas use
    // .optional(), which rejects '' and null (e.g. repoUrl: '' fails z.url()).
    output: { omit_empty_optional_fields: true },
    // Fallback for media not covered by a collection; every collection below
    // stores images under src/assets/ so Astro optimizes them.
    media_folder: 'public/uploads',
    public_folder: '/uploads',
    collections: [
      {
        name: 'blog',
        label: 'Posts',
        label_singular: 'Post',
        folder: 'src/content/blog',
        extension: 'md',
        format: 'frontmatter',
        create: true,
        // The file name is the slug, i.e. the post URL /blog/<slug>/.
        slug: '{{slug}}',
        media_folder: BLOG_MEDIA,
        public_folder: BLOG_MEDIA,
        sortable_fields: ['date', 'title'],
        summary: '{{title}} ({{date}})',
        fields: [
          { name: 'title', label: 'Title', widget: 'string' },
          { name: 'date', label: 'Post date', widget: 'datetime', type: 'date', default: '{{now}}' },
          {
            name: 'excerpt',
            label: 'Excerpt',
            widget: 'text',
            required: false,
            maxlength: 500,
            hint: 'Short summary shown in listings, RSS and search results.',
          },
          { name: 'tags', label: 'Tags', widget: 'list', required: false, default: [] },
          { name: 'heroImage', label: 'Hero image', widget: 'image', required: false },
          {
            name: 'draft',
            label: 'Draft',
            widget: 'boolean',
            default: false,
            hint: 'Drafts are kept out of the site.',
          },
          {
            name: 'seoTitle',
            label: 'SEO title',
            widget: 'string',
            required: false,
            hint: 'Overrides the title in search and social previews.',
          },
          {
            name: 'description',
            label: 'SEO description',
            widget: 'text',
            required: false,
            hint: 'Overrides the excerpt in search and social previews.',
          },
          { name: 'body', label: 'Body', widget: 'markdown' },
        ],
      },
      {
        name: 'projects',
        label: 'Projects',
        label_singular: 'Project',
        folder: 'src/content/projects',
        extension: 'md',
        format: 'frontmatter',
        create: true,
        // The file name is the slug, i.e. the case-study URL /projects/<slug>/.
        slug: '{{slug}}',
        media_folder: PROJECTS_MEDIA,
        public_folder: PROJECTS_MEDIA,
        sortable_fields: ['title', 'startDate', 'order'],
        summary: '{{title}} ({{status}})',
        fields: [
          { name: 'title', label: 'Title', widget: 'string' },
          {
            name: 'summary',
            label: 'Summary',
            widget: 'text',
            maxlength: 280,
            hint: 'One or two sentences shown on the project card.',
          },
          {
            name: 'tech',
            label: 'Tech',
            widget: 'list',
            required: false,
            default: [],
            hint: 'Languages, frameworks and tools, comma-separated.',
          },
          {
            name: 'role',
            label: 'Role',
            widget: 'string',
            required: false,
            hint: 'e.g. Solo developer, Backend lead.',
          },
          {
            name: 'status',
            label: 'Status',
            widget: 'select',
            options: [
              { label: 'Active', value: 'active' },
              { label: 'Maintained', value: 'maintained' },
              { label: 'Archived', value: 'archived' },
            ],
            default: 'active',
          },
          { name: 'startDate', label: 'Start date', widget: 'datetime', type: 'date', required: false },
          {
            name: 'endDate',
            label: 'End date',
            widget: 'datetime',
            type: 'date',
            required: false,
            hint: 'Leave empty for ongoing projects ("present").',
          },
          { name: 'repoUrl', label: 'Repository URL', widget: 'string', type: 'url', required: false },
          { name: 'liveUrl', label: 'Live URL', widget: 'string', type: 'url', required: false },
          { name: 'cover', label: 'Cover image', widget: 'image', required: false },
          {
            name: 'coverAlt',
            label: 'Cover alt text',
            widget: 'string',
            required: false,
            hint: 'Describes the cover for screen readers. Defaults to the title.',
          },
          {
            name: 'featured',
            label: 'Featured',
            widget: 'boolean',
            default: false,
            hint: 'Featured projects are listed first.',
          },
          {
            name: 'order',
            label: 'Order',
            widget: 'number',
            value_type: 'int',
            required: false,
            hint: 'Lower numbers come first; empty sorts after numbered projects, newest start date first.',
          },
          {
            name: 'draft',
            label: 'Draft',
            widget: 'boolean',
            default: false,
            hint: 'Drafts are kept out of the site.',
          },
          {
            name: 'seoTitle',
            label: 'SEO title',
            widget: 'string',
            required: false,
            hint: 'Overrides the title in search and social previews.',
          },
          {
            name: 'description',
            label: 'SEO description',
            widget: 'text',
            required: false,
            hint: 'Overrides the summary in search and social previews.',
          },
          {
            name: 'body',
            label: 'Case study',
            widget: 'markdown',
            required: false,
            hint: "Optional. Leave empty for a card-only project. Suggested headings: Problem, Approach, Challenges, Outcome, What I'd do differently.",
          },
        ],
      },
      {
        name: 'pages',
        label: 'Pages',
        files: [
          {
            name: 'home',
            label: 'Home page',
            file: 'src/content/home/index.md',
            media_folder: HOME_MEDIA,
            public_folder: HOME_MEDIA,
            fields: [
              { name: 'title', label: 'Page title', widget: 'string' },
              { name: 'name', label: 'Name', widget: 'string', required: false, hint: 'Shown in the hero.' },
              { name: 'picture', label: 'Picture', widget: 'image', required: false },
              {
                name: 'description',
                label: 'SEO description',
                widget: 'text',
                required: false,
              },
              {
                name: 'shareImage',
                label: 'Share image',
                widget: 'image',
                required: false,
                hint: 'Shown when the home page is shared on social media (1200×630). Defaults to the picture.',
              },
              { name: 'body', label: 'Bio', widget: 'markdown', required: false },
            ],
          },
          {
            name: 'site',
            label: 'Site settings',
            file: 'src/data/site.json',
            format: 'json',
            media_folder: SITE_MEDIA,
            public_folder: SITE_MEDIA,
            fields: [
              { name: 'title', label: 'Site title', widget: 'string', hint: 'Used for RSS and social previews.' },
              { name: 'description', label: 'Site description', widget: 'string' },
              { name: 'author', label: 'Author', widget: 'string' },
              { name: 'email', label: 'Contact email', widget: 'string', required: false },
              {
                name: 'favicon',
                label: 'Favicon',
                widget: 'image',
                accept: 'image/png,image/jpeg,image/webp',
                hint: 'Square image, at least 512×512. Browser tab, home-screen and feed-reader icons are generated from it.',
              },
              {
                name: 'shareImage',
                label: 'Default share image',
                widget: 'image',
                required: false,
                accept: 'image/png,image/jpeg,image/webp',
                hint: 'Social-media preview for pages without their own image (1200×630). Posts without a hero image share without one.',
              },
              {
                name: 'twitter',
                label: 'X (Twitter) handle',
                widget: 'string',
                required: false,
                hint: 'e.g. @name. Added to X/Twitter cards.',
              },
              {
                name: 'links',
                label: 'Footer links',
                widget: 'list',
                required: false,
                fields: [
                  { name: 'label', label: 'Label', widget: 'string' },
                  { name: 'url', label: 'URL', widget: 'string' },
                ],
              },
            ],
          },
        ],
      },
    ],
  }
}
