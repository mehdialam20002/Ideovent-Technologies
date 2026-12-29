import { lazy, Suspense, useEffect, type ComponentType } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import { ScrollToTop } from "@/components/util/ScrollToTop";
import { RouteErrorBoundary, RouteRendered } from "@/components/util/RouteErrorBoundary";
import { crmMovedOut, crmOriginUrl, isCrmHost, mainSiteUrl } from "@/lib/host";
import { ContentAfterHydration } from "@/lib/cms/context";
import { SiteTheme } from "./AppProviders";

import Index from "./pages/Index"; // eager: landing page

/*

importFixedReplyChatbotfrom"./components/FixedReplyChatbot";
  THE PUBLIC PAGES ARE LAZY AND PRELOADABLE (3 Oct 2026, perf).

  A prerendered page (scripts/prerender-heads.mjs) is hydrated by src/main.tsx,
  and React cannot hydrate a lazy() page whose chunk is not in yet: it keeps the
  HTML and waits, and any update meanwhile (the theme provider's first effect,
  the stored content) throws that HTML away and redraws the page (React error
  #421). So the build writes the page's name on #root (data-page), main.tsx
  loads that page's chunk first (preloadPage) and only then hydrates, and a
  loaded page renders straight away instead of through lazy(). A page reached by
  a link loads exactly as before: lazy(), with the spinner while it comes.
*/
type PageModule<P> = { default: ComponentType<P> };
const PAGE_LOADERS = new Map<string, () => Promise<unknown>>();
let renderedOnServer: string | null = null;

function lazyPage<P extends object>(name: string, load: () => Promise<PageModule<P>>): ComponentType<P> {
  let loaded: ComponentType<P> | null = null;
  // `loaded` is set before React hears the promise resolve, so a page that has
  // rendered once always renders as `loaded` (never Lazy, then the page).
  const get = () => load().then((m) => ((loaded = m.default), m));
  PAGE_LOADERS.set(name, get);
  const Lazy = lazy(get) as unknown as ComponentType<P>;
  function Page(props: P) {
    if (typeof window === "undefined") renderedOnServer = name;
    const Loaded = loaded;
    return Loaded ? <Loaded {...props} /> : <Lazy {...props} />;
  }
  return Page;
}

/** Load a prerendered page's chunk before hydrating it (src/main.tsx). Unknown name: nothing to wait for. */
export function preloadPage(name: string | undefined): Promise<unknown> {
  const load = name ? PAGE_LOADERS.get(name) : undefined;
  return load ? load() : Promise.resolve();
}

/** The build only (src/entry-server.tsx): which lazy page the last render showed, then forget it. */
export function takeRenderedPage(): string | null {
  const name = renderedOnServer;
  renderedOnServer = null;
  return name;
}

const About = lazyPage("About", () => import("./pages/About"));
const ServicesPage = lazyPage("ServicesPage", () => import("./pages/ServicesPage"));
const ServiceDetail = lazyPage("ServiceDetail", () => import("./pages/ServiceDetail"));
const Work = lazyPage("Work", () => import("./pages/Work"));
const CaseStudy = lazyPage("CaseStudy", () => import("./pages/CaseStudy"));
const Blog = lazyPage("Blog", () => import("./pages/Blog"));
const BlogDetail = lazyPage("BlogDetail", () => import("./pages/BlogDetail"));
const Contact = lazyPage("Contact", () => import("./pages/Contact"));
const Careers = lazyPage("Careers", () => import("./pages/Careers"));
const Internship = lazyPage("Internship", () => import("./pages/Internship"));
const EduFlow = lazyPage("EduFlow", () => import("./pages/EduFlow"));
const Pricing = lazyPage("Pricing", () => import("./pages/Pricing"));
const FAQ = lazyPage("FAQ", () => import("./pages/FAQ"));
const WebsiteLanding = lazyPage("WebsiteLanding", () => import("./pages/websites/WebsiteLanding"));
const Checkout = lazy(() => import("./pages/Checkout"));
const CheckoutResult = lazy(() => import("./pages/CheckoutResult"));
const Legal = lazyPage("Legal", () => import("./pages/Legal"));
const CertificateVerify = lazyPage("CertificateVerify", () => import("./pages/CertificateVerify"));
const Pitch = lazy(() => import("./pages/Pitch"));
const DemoSiteRoute = lazy(() => import("./pages/DemoSiteRoute"));
const NotFound = lazy(() => import("./pages/NotFound"));

const AdminAuthProvider = lazy(() => import("@/admin/auth").then((m) => ({ default: m.AdminAuthProvider })));
const ProtectedRoute = lazy(() => import("@/admin/ProtectedRoute").then((m) => ({ default: m.ProtectedRoute })));
const AdminLayout = lazy(() => import("@/admin/AdminLayout"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminCollection = lazy(() => import("./pages/admin/AdminCollection"));
const AdminSingleton = lazy(() => import("./pages/admin/AdminSingleton"));
const AdminCertificates = lazy(() => import("./pages/admin/AdminCertificates"));
const AdminSubmissions = lazy(() => import("./pages/admin/AdminSubmissions"));
const AdminApplications = lazy(() => import("./pages/admin/AdminApplications"));
const AdminCareers = lazy(() => import("./pages/admin/AdminCareers"));
const AdminDemoPreview = lazy(() => import("./pages/admin/AdminDemoPreview"));
const AdminTemplates = lazy(() => import("./pages/admin/AdminTemplates"));
const AdminTemplatePreview = lazy(() => import("./pages/admin/AdminTemplatePreview"));
const AdminAiKeys = lazy(() => import("./pages/admin/AdminAiKeys"));
const OutreachRedirect = lazy(() => import("@/crm/OutreachRedirect"));
const AdminLeadFinder = lazy(() => import("./pages/admin/AdminLeadFinder"));
const AdminPayments = lazy(() => import("./pages/admin/AdminPayments"));

/* The CRM: its own full-screen app at /crm (or at the root of crm.ideovent.in,
   see CRM_HOST_ROUTES below), same sign-in as /admin. */
const CrmLayout = lazy(() => import("@/crm/CrmLayout"));
const CrmDashboard = lazy(() => import("@/crm/dashboard/CrmDashboard"));
const CrmLeads = lazy(() => import("@/crm/leads/CrmLeads"));
const CrmLeadPage = lazy(() => import("@/crm/lead/CrmLeadPage"));
const CrmPipeline = lazy(() => import("@/crm/pipeline/CrmPipeline"));
const CrmToday = lazy(() => import("@/crm/today/CrmToday"));
const CrmDemos = lazy(() => import("@/crm/demos/CrmDemos"));
const CrmFinder = lazy(() => import("@/crm/finder/CrmFinder"));
const CrmImport = lazy(() => import("@/crm/import/CrmImport"));
const CrmSettings = lazy(() => import("@/crm/settings/CrmSettings"));
/* Settings > Meta Lead Ads (2 Oct 2026, meta-leads-spec 6.1): Facebook and Instagram form leads coming in by themselves. */
const MetaLeadsPage = lazy(() => import("@/crm/meta/MetaLeadsPage"));
/* The client files (4 Oct 2026, client-process-spec 10.1): from a yes to the exit. Mehdi only. */
const CrmClients = lazy(() => import("@/crm/clients/CrmClients"));
const ClientPage = lazy(() => import("@/crm/clients/ClientPage"));
const ClientSettingsPage = lazy(() => import("@/crm/clients/ClientSettings"));
/* The team (1 Oct 2026, spec 10.1): a person's own page, and the gates by role. */
const CrmMePage = lazy(() => import("@/crm/me/CrmMePage"));
const RoleGate = lazy(() => import("@/crm/auth/RoleGate"));
const ByRole = lazy(() => import("@/crm/auth/RoleGate").then((m) => ({ default: m.ByRole })));

/*
  Two team screens are built by other work packages of the same release
  (spec 14.2): My day (src/crm/home/MyDay.tsx) and the Team page
  (src/crm/team/CrmTeam.tsx). Until its file exists a route shows an interim
  screen (Today's queue; a short note), and the glob picks the file up the
  moment it lands, with no edit here. Once both exist, these become plain
  lazy imports like the ones above.
*/
const LATER_SCREENS = import.meta.glob<Record<string, unknown>>(["./crm/home/MyDay.tsx", "./crm/team/CrmTeam.tsx"]);
function laterScreen(path: string, name: string, interim: () => Promise<{ default: ComponentType }>) {
  const load = LATER_SCREENS[path];
  return lazy(load ? () => load().then((m) => ({ default: (m.default ?? m[name]) as ComponentType })) : interim);
}
const MyDay = laterScreen("./crm/home/MyDay.tsx", "MyDay", () => import("@/crm/today/CrmToday"));
const CrmTeam = laterScreen("./crm/team/CrmTeam.tsx", "CrmTeam", () =>
  import("@/crm/auth/RoleGate").then((m) => ({ default: m.TeamPending })),
);

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-primary" />
    </div>
  );
}

/*
  THE CRM ON ITS OWN SUBDOMAIN (30 Sep 2026).

  One build serves two hosts. On the main site (ideovent.vercel.app today,
  www.ideovent.in later) the CRM is the /crm section, exactly as before. On
  crm.ideovent.in (crm.localhost in development) the app is ONLY the CRM: its
  screens sit at the root, /login is the sign-in, and no public page is served
  there. Read once: a page's host never changes without a full page load.
*/
const ON_CRM_HOST = isCrmHost();

/* The CRM's screens, relative to wherever it is mounted (/crm or /). CRM.* in
   src/crm/nav.ts builds the links to them from the same host test.
   Who opens which (spec 10.1): the first screen is My day for a member and
   the dashboard for everyone else; RoleGate shows "This screen is Mehdi's" to
   anyone the screen is not for (admins: Clients, Demos, Lead finder, Import,
   Settings; members: those and Team). The database refuses the same people
   anyway (the client files: 0014, owner only). */
const CRM_SCREENS = (
  <>
    <Route index element={<ByRole member={<MyDay />} other={<CrmDashboard />} />} />
    <Route path="leads" element={<CrmLeads />} />
    <Route path="leads/:id" element={<CrmLeadPage />} />
    <Route path="pipeline" element={<CrmPipeline />} />
    <Route path="today" element={<CrmToday />} />
    <Route path="team" element={<RoleGate action="team.view"><CrmTeam /></RoleGate>} />
    <Route path="me" element={<CrmMePage />} />
    <Route path="demos" element={<RoleGate action="demos.manage"><CrmDemos /></RoleGate>} />
    <Route path="finder" element={<RoleGate action="finder"><CrmFinder /></RoleGate>} />
    <Route path="import" element={<RoleGate action="lead.import"><CrmImport /></RoleGate>} />
    <Route path="settings" element={<RoleGate action="settings"><CrmSettings /></RoleGate>} />
    <Route path="settings/meta" element={<RoleGate action="settings"><MetaLeadsPage /></RoleGate>} />
    <Route path="settings/clients" element={<RoleGate action="settings"><ClientSettingsPage /></RoleGate>} />
    <Route path="clients" element={<RoleGate action="clients"><CrmClients /></RoleGate>} />
    <Route path="clients/:projectId" element={<RoleGate action="clients"><ClientPage /></RoleGate>} />
  </>
);

/** A whole-page move to another origin, which a router <Navigate> cannot make. */
function LeaveFor({ href }: { href: string }) {
  useEffect(() => {
    window.location.replace(href);
  }, [href]);
  return <PageLoader />;
}

/*
  /crm ON THE MAIN SITE. Today (VITE_CRM_URL empty), and always on localhost:
  the CRM itself, behind the same guard as /admin. Once the CRM has its own
  subdomain (crmMovedOut in lib/host.ts): the same screen there, query and all,
  /crm/leads/ol_1?view=all -> https://crm.ideovent.in/leads/ol_1?view=all.
*/
function CrmOnMainSite() {
  const { pathname, search, hash } = useLocation();
  if (crmMovedOut()) return <LeaveFor href={crmOriginUrl(pathname + search + hash)} />;
  return (
    <AdminAuthProvider>
      <ProtectedRoute>
        <CrmLayout />
      </ProtectedRoute>
    </AdminAuthProvider>
  );
}

/* On the CRM host: an admin page or a demo, both of which live on the main site. */
function ToMainSite() {
  const { pathname, search, hash } = useLocation();
  const href = mainSiteUrl(pathname + search + hash);
  // Never back to this very host (VITE_PUBLIC_URL pointing here would loop).
  if (!/^https?:\/\//i.test(href) || new URL(href).host === window.location.host) return <Navigate to="/" replace />;
  return <LeaveFor href={href} />;
}

/* On the CRM host: an address copied from the main site's /crm, as the same screen here. */
function WithoutCrmPrefix() {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={(pathname.replace(/^\/crm(?=\/|$)/, "") || "/") + search + hash} replace />;
}

/*
  THE ROUTE TABLE ON THE CRM HOST. Keep the two marker comments: the sitemap
  script (scripts/generate-sitemap.mjs) skips every line between them, because
  none of these addresses exists on the main site.
*/
const CRM_HOST_ROUTES = (
  <Routes>
    {/* crm-host-routes:start */}
    <Route path="/" element={<AdminAuthProvider><Outlet /></AdminAuthProvider>}>
      <Route path="login" element={<AdminLogin />} />
      <Route element={<ProtectedRoute><CrmLayout /></ProtectedRoute>}>
        {CRM_SCREENS}
      </Route>
      {/* Old /admin/outreach?lead=<id> links: the matching CRM screen, on this host. */}
      <Route path="admin/outreach" element={<OutreachRedirect />} />
      {/* The admin and every demo are on the main site. */}
      <Route path="admin/*" element={<ToMainSite />} />
      <Route path="site/*" element={<ToMainSite />} />
      <Route path="pitch/*" element={<ToMainSite />} />
      <Route path="crm/*" element={<WithoutCrmPrefix />} />
      {/* Anything else, the public pages included: the CRM dashboard. */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
    {/* crm-host-routes:end */}
  </Routes>
);

/*
  TWO TOAST SYSTEMS WERE MOUNTED HERE AND NEITHER WAS EVER USED.

  <Toaster /> (Radix) and <Sonner /> both sat at the top of this tree, so both
  shipped in the entry chunk that gates the first paint, sonner 15.75 KB,
  components/ui/toast.tsx 2.63 KB and hooks/use-toast.ts 1.19 KB by the entry
  chunk's own sourcemap, plus @radix-ui/react-toast inside the radix chunk. A grep
  for `toast(` and `useToast(` across src/ returns nothing outside the shadcn
  component definitions themselves: every message the site actually shows is
  inline (the contact form's error summary, the admin's alert()). They were scaffold
  left over from the starter template.

  The components stay on disk as part of the shadcn kit. They are unreferenced, so
  they cost nothing. And anything that wants a toast can mount them again here.

  A <TooltipProvider> was mounted here for the same reason and was dead in the same
  way: nothing on the site renders a <Tooltip>. A grep for the component returns only
  its own definition and components/ui/sidebar.tsx, which has no consumers either. The
  provider is pure context. It renders no DOM and changes no behaviour on its own, 
  but importing it pulled @radix-ui/react-tooltip (and with it @floating-ui/dom and
  react-remove-scroll) into the chunk that gates the first paint on every route. Put
  it back around whatever subtree needs tooltips on the day something actually uses one.
*/
/*
  THE ROUTER IS THE ONLY DIFFERENCE BETWEEN THE BROWSER AND THE BUILD (3 Oct 2026).
  The build renders each prerendered page with this same body inside a
  StaticRouter (src/entry-server.tsx, scripts/prerender-heads.mjs), and the
  browser hydrates that HTML inside the BrowserRouter below (src/main.tsx). Keep
  everything that renders inside AppBody, so the two trees stay one tree.
*/
const App = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "") || "/"}>
    <AppBody />
  </BrowserRouter>
);

export function AppBody() {
  return (
  <>
    <ScrollToTop />
    {/*
      Outside the Suspense, so a lazy page whose chunk is gone after a deploy
      (or that throws while rendering) lands here instead of unmounting the
      whole tree. Why a chunk goes missing, and the reload that usually fixes
      it first: components/util/RouteErrorBoundary.tsx.
    */}
    <RouteErrorBoundary>
    <Suspense fallback={<PageLoader />}>
    {/* The theme provider lives in here, not with the others: see SiteTheme in ./AppProviders. */}
    <SiteTheme>
      {/* crm.ideovent.in renders only the CRM (CRM_HOST_ROUTES above); every other host, the site. */}
      {ON_CRM_HOST ? CRM_HOST_ROUTES : (
      <Routes>
        {/* Public */}
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/blogs/:id" element={<BlogDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/internship" element={<Internship />} />
        <Route path="/eduflow" element={<EduFlow />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/faq" element={<FAQ />} />
        {/* Keyword landing pages (2 Oct 2026), one component, content in
            src/pages/websites/content/. Each path is a static line on purpose:
            scripts/generate-sitemap.mjs lists static routes only, and this
            file is how "websites" is reserved against a pitch slug
            (src/lib/pitch/reservedRoutes.ts, scripts/sync-noindex-header.mjs).
            The paths are fixed: other pages and posts link to them. */}
        <Route path="/websites" element={<WebsiteLanding id="hub" />} />
        <Route path="/websites/dental-clinic" element={<WebsiteLanding id="dental-clinic" />} />
        <Route path="/websites/school" element={<WebsiteLanding id="school" />} />
        <Route path="/websites/coaching-institute" element={<WebsiteLanding id="coaching-institute" />} />
        <Route path="/websites/gym" element={<WebsiteLanding id="gym" />} />
        <Route path="/websites/salon" element={<WebsiteLanding id="salon" />} />          <Route path="/websites/wedding-photographer" element={<WebsiteLanding id="wedding-photographer" />} />
        <Route path="/websites/899-per-month" element={<WebsiteLanding id="899-per-month" />} />
        {/* Paying for a monthly or yearly website plan with Razorpay (noindex,
            and out of the sitemap: every route here is parameterised or a
            <Navigate>). The flow and its fallback: src/pages/Checkout.tsx. */}
        <Route path="/checkout" element={<Navigate to="/pricing" replace />} />
        <Route path="/checkout/:plan" element={<Checkout />} />
        <Route path="/checkout/:plan/:outcome" element={<CheckoutResult />} />
        <Route path="/privacy" element={<Legal kind="privacy" />} />
        <Route path="/terms" element={<Legal kind="terms" />} />
        <Route path="/refund" element={<Legal kind="refund" />} />
        <Route path="/disclaimer" element={<Legal kind="disclaimer" />} />
        <Route path="/verify" element={<CertificateVerify />} />
        <Route path="/verify/:certId" element={<CertificateVerify />} />

        {/* Legacy redirects */}
        <Route path="/blogs" element={<Navigate to="/blog" replace />} />
        <Route path="/projects" element={<Navigate to="/work" replace />} />
        <Route path="/portfolio" element={<Navigate to="/work" replace />} />
        <Route path="/ii" element={<Navigate to="/internship" replace />} />
        {/* The SEO service moved to /services/seo on 1 Oct 2026; vercel.json
            301s the old address, this covers a click inside the app. */}
        <Route path="/services/seo-digital-marketing" element={<Navigate to="/services/seo" replace />} />
        {/* The programme is called Ideovent LaunchPad everywhere in
            13-launchpad/. /internship stays the canonical URL because it is
            what is already linked and indexed; this is an alias, not a move. */}
        <Route path="/launchpad" element={<Navigate to="/internship" replace />} />

        {/* Admin: Mehdi's alone. Since the CRM team (0011) other people can sign in
            (to the CRM); ownerOnly shows them "This page is for Mehdi" here. */}
        <Route path="/admin" element={<AdminAuthProvider><Outlet /></AdminAuthProvider>}>
          <Route path="login" element={<AdminLogin />} />
          <Route element={<ProtectedRoute ownerOnly><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="c/:collection" element={<AdminCollection />} />
            <Route path="s/:singleton" element={<AdminSingleton />} />
            <Route path="certificates" element={<AdminCertificates />} />
            <Route path="submissions" element={<AdminSubmissions />} />
            <Route path="applications" element={<AdminApplications />} />
            <Route path="careers" element={<AdminCareers />} />
            {/*
              Previewing a demo the public route will not serve.

              Only a `sent` demo opens at /site/<slug>, so a draft has to be
              viewable somewhere, and the wrong answer is a ?preview=1 flag on
              the public route: a query parameter anyone can type is not a
              gate, and it would make every draft readable by whoever guesses
              a slug. This is behind the same login as the rest of /admin, and
              it records no open, so the count still answers "did the
              institute open it" rather than "how often did Mehdi check".
            */}
            <Route path="preview/site/:slug/*" element={<AdminDemoPreview />} />
            {/* The ten fixed templates: preview and duplicate, nothing else.
                They are code, not records; see src/lib/demo/templates. */}
            <Route path="templates" element={<AdminTemplates />} />
            {/* Keys for the poster reader (/api/poster). Stored in Supabase under
                admin-only RLS, never in the content store; see src/lib/ai/keys.ts. */}
            <Route path="ai-keys" element={<AdminAiKeys />} />
            {/* Outreach moved to the CRM at /crm (its own tab). Old links,
                including ?lead=<id>, land on the matching CRM screen. */}
            <Route path="outreach" element={<OutreachRedirect />} />
            <Route path="lead-finder" element={<AdminLeadFinder />} />
            {/* Razorpay subscriptions and payments, from the signed webhook
                (public.payment_events, migration 0010). */}
            <Route path="payments" element={<AdminPayments />} />
          </Route>
          {/*
            A template rendered by the real demo page, full width rather than
            inside the admin shell, because a template is judged as the design
            a director will see. Same login: ProtectedRoute wraps it directly.
          */}
          <Route path="preview/template/:id/*" element={<ProtectedRoute ownerOnly><AdminTemplatePreview /></ProtectedRoute>} />
        </Route>

        {/*
          THE CRM. Full screen and outside AdminLayout (it has its own rail and
          top bar), but behind the SAME guard: AdminAuthProvider + ProtectedRoute,
          exactly as /admin. Leads live in the outreach store (0007_outreach.sql
          or localStorage ideovent_outreach_v1), never in the CMS content.
          After go-live CrmOnMainSite hands every /crm address to crm.ideovent.in.
        */}
        <Route path="/crm" element={<CrmOnMainSite />}>
          {CRM_SCREENS}
          <Route path="*" element={<Navigate to="/crm" replace />} />
        </Route>

        {/*
          Pitch pages.

          /pitch/<slug> is the stable address, and the bare /<slug> is the one
          that actually goes into a WhatsApp message, because ideovent.in/the-
          institutes-own-name is the whole point: it looks made for them before
          the page has even loaded.

          Mounting a dynamic segment at the root is safe here. React Router
          ranks a static segment above a dynamic one, so every route declared
          above still wins its own path, and /:slug only ever sees an address
          that matched nothing else. Pitch.tsx renders the ordinary 404 when
          there is no record, so a typo behaves exactly as it did before.
        */}
        {/*
          Demo sites.

          The institute's OWN website, already built, under their own name.
          Mehdi sends the link and says "dekhiye, aapke liye ye website banayi
          hai". It is not a proposal: the pitch pages below are the proposal,
          and the two go out in different conversations.

          /site/ IS ITS OWN NAMESPACE, one segment down, so a demo and a pitch
          for the same institute can never collide at the router and a pasted
          link is unambiguous about which of the two it is. Declaring this
          route also reserves "site" against every future pitch slug for free:
          src/lib/pitch/reservedRoutes.ts parses THIS file rather than reading
          a list somebody has to remember to update.

          It is declared ABOVE the bare /:slug for readability only. React
          Router ranks a two-segment literal path above a one-segment dynamic
          one whatever the order, so /site/x could never have been eaten by
          the pitch route.
        */}
        {/* /* : every subpage of a multi-page demo (/admissions, /courses/<course>). */}
        <Route path="/site/:slug/*" element={<DemoSiteRoute />} />

        <Route path="/pitch/:slug" element={<Pitch />} />
        <Route path="/:slug" element={<Pitch />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
      )}
      {/* A sibling of <Routes> in the same Suspense, so it commits only once
          the routed page has: that is what clears the reload guard. */}
      <RouteRendered />
      {/* The same moment publishes the stored content held while a
          prerendered page hydrated (src/lib/cms/loader.ts). */}
      <ContentAfterHydration />
    </SiteTheme>
    </Suspense>
      {!ON_CRM_HOST&& <FixedReplyChatbot />}
    </RouteErrorBoundary>
  </>
  );
}

export default App;
import FixedReplyChatbot from "./components/FixedReplyChatbot";
