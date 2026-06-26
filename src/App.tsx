/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import {
  FileCode,
  FileText,
  Plus,
  Trash2,
  Copy,
  Download,
  Check,
  Globe,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Info,
  ExternalLink,
  Search,
  BookOpen,
  Sliders,
  Sparkles,
  HelpCircle,
  FileCode2,
  ListRestart,
  Upload,
  FileJson,
  Share2,
  Eye,
  MapPin,
  Phone,
  Mail,
  Building2,
  Bot,
  Folder,
  FolderClosed,
  Lock,
  Unlock,
  Shield,
  ShieldAlert,
  Server,
  Key,
  Terminal,
  HardDrive,
  Image,
  Crop,
  Facebook,
  Linkedin,
  Twitter,
  Instagram,
  Send,
  Languages
} from 'lucide-react';
import { SitemapEntry, RobotsRule, ValidationIssue, ChangeFrequency, OgMetaConfig, HreflangEntry, AttachedFile } from './types';
import { GoogleRichPreview } from './components/GoogleRichPreview';
import { AIImageGenerator } from './components/AIImageGenerator';

const MaakTechLogo = ({ className = "h-14" }: { className?: string }) => (
  <svg viewBox="0 0 550 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="maakGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#CCFF00" />
        <stop offset="100%" stopColor="#E6C300" />
      </linearGradient>
      <linearGradient id="swooshGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#39B54A" />
        <stop offset="50%" stopColor="#00E676" />
        <stop offset="100%" stopColor="#39B54A" />
      </linearGradient>
    </defs>
    
    {/* MAAK text */}
    <text x="60" y="125" fill="url(#maakGrad)" fontSize="110" fontWeight="900" fontFamily="'Impact', 'Arial Black', sans-serif" letterSpacing="2">
      MAAK
    </text>
    
    {/* Tech text overlapping the K */}
    <text x="400" y="90" fill="#FFC107" fontSize="55" fontWeight="bold" fontStyle="italic" fontFamily="'Georgia', 'Brush Script MT', cursive, serif" letterSpacing="0">
      Tech
    </text>
    
    {/* Green Swoosh/Arch */}
    <path d="M 10 130 C 150 70, 350 70, 500 130 C 350 90, 150 90, 10 130" fill="url(#swooshGrad)" />
    
    {/* Bottom green lines fading at the ends */}
    <line x1="40" y1="155" x2="105" y2="155" stroke="#39B54A" strokeWidth="3" strokeLinecap="round" />
    <line x1="410" y1="155" x2="475" y2="155" stroke="#39B54A" strokeWidth="3" strokeLinecap="round" />
    
    {/* Phone Number */}
    <text x="115" y="165" fill="#111827" fontSize="28" fontWeight="bold" fontFamily="'Courier New', monospace" letterSpacing="10">
      01721117665
    </text>
    
    {/* AI label on the right */}
    <text x="485" y="162" fill="#2962FF" fontSize="18" fontWeight="bold" fontStyle="italic" fontFamily="sans-serif">
      AI
    </text>
  </svg>
);

// Initial preloaded Sitemap pages
const INITIAL_SITEMAP_ENTRIES: SitemapEntry[] = [
  { id: '1', path: '/', lastmod: '2026-06-21', changefreq: 'daily', priority: 1.0 },
  { id: '2', path: '/features', lastmod: '2026-06-21', changefreq: 'weekly', priority: 0.8 },
  { id: '3', path: '/pricing', lastmod: '2026-06-21', changefreq: 'monthly', priority: 0.8 },
  { id: '4', path: '/blog', lastmod: '2026-06-21', changefreq: 'weekly', priority: 0.7 },
  { id: '5', path: '/docs', lastmod: '2026-06-21', changefreq: 'daily', priority: 0.9 },
  { id: '6', path: '/contact', lastmod: '2026-06-21', changefreq: 'yearly', priority: 0.5 },
  { id: '7', path: '/seo', lastmod: '2026-06-25', changefreq: 'daily', priority: 1.0 },
];

// Initial preloaded Robots.txt selectors
const INITIAL_ROBOTS_RULES: RobotsRule[] = [
  { id: 'r1', userAgent: '*', type: 'Disallow', path: '/admin' },
  { id: 'r2', userAgent: '*', type: 'Disallow', path: '/api/' },
  { id: 'r3', userAgent: '*', type: 'Disallow', path: '/tmp/' },
  { id: 'r4', userAgent: 'Googlebot', type: 'Allow', path: '/api/public' },
  { id: 'r5', userAgent: 'BadBot', type: 'Disallow', path: '/' },
];

const DEFAULT_OG_CONFIG: OgMetaConfig = {
  title: 'TFS Bangladesh | Leading Creative Systems',
  description: 'Providing pristine next-generation tech designs, super-fast applications, and professional tools for world-class projects.',
  url: 'https://tfsbd.com',
  type: 'website',
  siteName: 'TFS Bangladesh',
  imageUrl: 'https://images.unsplash.com/photo-161805182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&h=630&q=80',
  imageAlt: 'TFS Bangladesh Workspace Concept Artwork',
  twitterCard: 'summary_large_image',
  twitterSite: '@tfsbd',
  twitterCreator: '@karim_tfs',
  keywords: 'seo sitemap robots generator, tfs bangladesh, web production tools, metadata open graph cards',
  htmlLang: 'en',
  ogLocale: 'en_US',
  alternateLocales: ['es_ES', 'fr_FR', 'bn_BD']
};

// Seed default paths to demonstrate robots.txt block/allow crawl rules
const SIMULATED_SITES_TREE = [
  { path: '/', name: 'Home (Default index)', level: 0, isFolder: false },
  { path: '/features', name: '/features (Public features lists)', level: 1, isFolder: false },
  { path: '/pricing', name: '/pricing (Payment plans & levels)', level: 1, isFolder: false },
  { path: '/blog', name: '/blog (Content directory)', level: 1, isFolder: true },
  { path: '/blog/how-to-optimize-seo', name: '/blog/how-to-optimize-seo (Latest post)', level: 2, isFolder: false },
  { path: '/docs', name: '/docs (Support knowledgebase)', level: 1, isFolder: true },
  { path: '/docs/api', name: '/docs/api (API specifications)', level: 2, isFolder: false },
  { path: '/contact', name: '/contact (Support inquiries)', level: 1, isFolder: false },
  { path: '/admin', name: '/admin (Confidential Admin panel)', level: 1, isFolder: true },
  { path: '/admin/settings', name: '/admin/settings (Critical workspace params)', level: 2, isFolder: false },
  { path: '/admin/database', name: '/admin/database (Relational tables storage)', level: 2, isFolder: false },
  { path: '/api', name: '/api (Integrations backend entry)', level: 1, isFolder: true },
  { path: '/api/auth', name: '/api/auth (Credentials authorization gateway)', level: 2, isFolder: false },
  { path: '/api/public', name: '/api/public (Unrestricted developer endpoints)', level: 2, isFolder: false },
  { path: '/tmp', name: '/tmp (Internal temporary workspace runtime)', level: 1, isFolder: true },
  { path: '/tmp/cache', name: '/tmp/cache (Render memory caching lookup)', level: 2, isFolder: false }
];

const TRANSLATIONS = {
  en: {
    title: "Sitemap & Robots Generator",
    subtitle: "Design, test and export production-ready sitemaps and index exclusion rules. Fully conforms to Google SEO directives.",
    sitemapBuilder: "Sitemap Builder",
    robotsRulesLabel: "Robots.txt Rules",
    htaccessBuilder: "Apache .htaccess",
    ogXCards: "OG & X Cards",
    folderGenerator: "Folder Generator",
    targetWebsiteDomain: "Target Website Domain",
    addNewCustomDomain: "Add custom domain (e.g. google.com)",
    addBtn: "Add",
    exportConfig: "Export config",
    importConfig: "Import config",
    backupTitle: "State Backup & Restores",
    sitemapHeaderTitle: "Sitemap Nodes & Pages Configuration",
    sitemapHeaderSubtitle: "Configure absolute website endpoints to construct a search crawler-friendly sitemap tree schema. Custom canonical routing rules automatically resolved.",
    addNewPageTitle: "Add New Page to Sitemap",
    relativePagePath: "Relative page path",
    changeFrequency: "Change Frequency",
    priority: "Priority",
    actions: "Actions",
    addPageNodeBtn: "Add Page node",
    noPagePathways: "No page pathways declared. Enter a route below to begin building!",
    robotsHeaderTitle: "Crawl Directive Policies (robots.txt)",
    robotsHeaderSubtitle: "Define exclusion policies for specific user agents. Tell search spiders which subroutes are private or searchable.",
    addCrawlPolicyRule: "Add New Crawl Policy Rule",
    userAgentSpider: "User Agent (Spider)",
    accessDirective: "Access Directive",
    relativeSubPathDir: "Relative sub-path / directory",
    addRuleDirectiveBtn: "Add rule directive",
    noUserAgentGuidelines: "No user agent guidelines configured. Spiders will crawl full root.",
    ogHeaderTitle: "Open Graph & Social Cards Metadata",
    ogHeaderSubtitle: "Design highly-compliant microformat tags to define your page preview. Rich previews increase CTR in organic feeds.",
    folderHeaderTitle: "cPanel Root Folder Structure Generation",
    folderHeaderSubtitle: "Deploy a static workspace instantly to cPanel. Enter your subfolder name to dynamically re-adjust redirect files.",
    cpanelSubPathLabel: "cPanel Subroute",
    outputPreviewerPanel: "Cores & Output Previewer Panel",
    outputPreviewerSubtitle: "Live compiled files ready to be deployed to your production environment.",
    socialComposerTitle: "Real-Time Feed Simulator & Social Composer",
    googlePreviewTitle: "Google Search Engine Snippet Preview",
    aiAuditorTitle: "AI Studio SEO Auditor & Optimizer Agent"
  },
  bn: {
    title: "সাইটম্যাপ এবং রোবটস জেনারেটর",
    subtitle: "প্রোডাকশন-রেডি সাইটম্যাপ এবং ইনডেক্স বর্জন নিয়মগুলি ডিজাইন, পরীক্ষা এবং রপ্তানি করুন। সম্পূর্ণরূপে গুগল এসইও নির্দেশাবলীর সাথে সামঞ্জস্যপূর্ণ।",
    sitemapBuilder: "সাইটম্যাপ বিল্ডার",
    robotsRulesLabel: "রোবট টেক্সট নিয়মাবলী",
    htaccessBuilder: "অ্যাপাচি .htaccess",
    ogXCards: "ওজি ও এক্স কার্ডস",
    folderGenerator: "ফোল্ডার জেনারেটর",
    targetWebsiteDomain: "টার্গেট ওয়েবসাইট ডোমেইন",
    addNewCustomDomain: "কাস্টম ডোমেইন যুক্ত করুন (যেমন google.com)",
    addBtn: "যুক্ত করুন",
    exportConfig: "রপ্তানি করুন (JSON)",
    importConfig: "আমদানি করুন (JSON)",
    backupTitle: "ব্যাকআপ ও রিস্টোর",
    sitemapHeaderTitle: "সাইটম্যাপ নোড এবং পেজ কনফিগারেশন",
    sitemapHeaderSubtitle: "সার্চ ক্রলার-বান্ধব সাইটম্যাপ গঠন করতে সম্পূর্ণ ওয়েবসাইট এন্ডপয়েন্টগুলি কনফিগার করুন। কাস্টম ক্যানোনিকাল রাউটিং নিয়ম স্বয়ংক্রিয়ভাবে সমাধান করা হয়।",
    addNewPageTitle: "সাইটম্যাপে নতুন পৃষ্ঠা যুক্ত করুন",
    relativePagePath: "আপেক্ষিক পৃষ্ঠা পাথ",
    changeFrequency: "পরিবর্তন ফ্রিকোয়েন্সি",
    priority: "অগ্রাধিকার",
    actions: "কার্যক্রম",
    addPageNodeBtn: "পেজ নোড যোগ করুন",
    noPagePathways: "কোনো পেজ পাথওয়ে ঘোষণা করা হয়নি। শুরু করতে নিচে একটি রুট লিখুন!",
    robotsHeaderTitle: "ক্রল নির্দেশিকা পলিসি (robots.txt)",
    robotsHeaderSubtitle: "নির্দিষ্ট ইউজার এজেন্টের জন্য বর্জনীয় পলিসি নির্ধারণ করুন। সার্চ স্পাইডারকে বলুন কোন সাবরুটগুলি গোপন বা অনুসন্ধানযোগ্য।",
    addCrawlPolicyRule: "নতুন ক্রল পলিসি রুল যুক্ত করুন",
    userAgentSpider: "ইউজার এজেন্ট (স্পাইডার)",
    accessDirective: "অ্যাক্সেস নির্দেশিকা",
    relativeSubPathDir: "আপেক্ষিক উপ-পাথ / ডিরেক্টরি",
    addRuleDirectiveBtn: "পলিসি রুল যোগ করুন",
    noUserAgentGuidelines: "কোনো ইউজার এজেন্ট নির্দেশিকা সেট করা নেই। স্পাইডার পুরো রুট ক্রল করবে।",
    ogHeaderTitle: "ওপেন গ্রাফ ও সোশ্যাল কার্ড মেটাডাটা",
    ogHeaderSubtitle: "আপনার পৃষ্ঠার প্রিভিউ নির্ধারণ করতে মানসম্মত মাইক্রোফরম্যাট ট্যাগ ডিজাইন করুন। সমৃদ্ধ প্রিভিউ অর্গানিক ফিডে ক্লিক বৃদ্ধিতে সহায়তা করে।",
    folderHeaderTitle: "cPanel রুট ফোল্ডার স্ট্রাকচার ফাইল জেনারেশন",
    folderHeaderSubtitle: "একটি স্ট্যাটিক ওয়ার্কস্পেস অবিলম্বে cPanel-এ স্থাপন করুন। রিডাইরেক্ট ফাইল রি-অ্যাডজাস্ট করতে আপনার সাবফোল্ডার নাম দিন।",
    cpanelSubPathLabel: "cPanel সাবরুট",
    outputPreviewerPanel: "আউটপুট প্রিভিউ প্যানেল",
    outputPreviewerSubtitle: "লাইভ কম্পাইল করা ফাইল আপনার প্রোডাকশন পরিবেশে স্থাপন করার জন্য প্রস্তুত।",
    socialComposerTitle: "রিয়েল-টাইম ফিড সিমুলেটর এবং সোশ্যাল কম্পোজার",
    googlePreviewTitle: "গুগল সার্চ ইঞ্জিন স্নিপেট প্রিভিউ",
    aiAuditorTitle: "এআই স্টুডিও এসইও অডিটর এবং অপ্টিমাইজার এজেন্ট"
  }
};

export default function App() {
  // App Core State
  const [uiLang, setUiLang] = useState<'en' | 'bn'>('en');
  const [previewMode, setPreviewMode] = useState<'code' | 'google-preview'>('code');
  const [activeTab, setActiveTab] = useState<'sitemap' | 'robots' | 'htaccess' | 'metadata' | 'generator' | 'pseo' | 'guide' | 'modify-studio'>('sitemap');
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
  const [simulatorAgent, setSimulatorAgent] = useState<string>('*');
  const [testPath, setTestPath] = useState<string>('');
  const [websiteUrl, setWebsiteUrl] = useState<string>('https://www.tfsbd.com/seo');
  const [domainsList, setDomainsList] = useState<string[]>([
    'https://www.tfsbd.com/seo',
    'https://tfsbd.com',
    'https://ais-pre-6ckpiloiwv4trlne7f5azr-139655912449.asia-east1.run.app'
  ]);
  const [customDomainInput, setCustomDomainInput] = useState<string>('');
  const [domainInputError, setDomainInputError] = useState<boolean>(false);
  const [sitemapEntries, setSitemapEntries] = useState<SitemapEntry[]>(INITIAL_SITEMAP_ENTRIES);
  const [robotsRules, setRobotsRules] = useState<RobotsRule[]>(INITIAL_ROBOTS_RULES);
  const [pseoPage, setPseoPage] = useState<number>(0);
  const [activePreviewUrl, setActivePreviewUrl] = useState<{ url: string; title: string; term: string; location: string } | null>(null);

  // .htaccess generator states
  const [htaccessHttpsRedirect, setHtaccessHttpsRedirect] = useState<boolean>(true);
  const [htaccessWwwRedirect, setHtaccessWwwRedirect] = useState<'none' | 'www' | 'non-www'>('www');
  const [htaccessSpaRedirect, setHtaccessSpaRedirect] = useState<boolean>(true);
  const [htaccessSpaSubfolder, setHtaccessSpaSubfolder] = useState<string>('/seo');
  const [htaccessGzip, setHtaccessGzip] = useState<boolean>(true);
  const [htaccessCaching, setHtaccessCaching] = useState<boolean>(true);
  const [htaccessSecurityHeaders, setHtaccessSecurityHeaders] = useState<boolean>(true);
  const [htaccessBlockBadBots, setHtaccessBlockBadBots] = useState<boolean>(false);

  // Layout customization states for user-adjustable card sizes
  const [containerWidth, setContainerWidth] = useState<'standard' | 'wide' | 'ultra'>('wide');
  const [cardDensity, setCardDensity] = useState<'compact' | 'comfortable' | 'spacious'>('comfortable');

  // Derived layouts based on card size adjustment choices
  const containerWidthClass = useMemo(() => {
    switch (containerWidth) {
      case 'standard': return 'max-w-7xl';
      case 'wide': return 'max-w-[1440px]';
      case 'ultra': return 'max-w-[1680px]';
      default: return 'max-w-[1440px]';
    }
  }, [containerWidth]);

  const cardPaddingClass = useMemo(() => {
    switch (cardDensity) {
      case 'compact': return 'p-3.5 sm:p-4';
      case 'comfortable': return 'p-5 sm:p-6';
      case 'spacious': return 'p-6 sm:p-8';
      default: return 'p-5 sm:p-6';
    }
  }, [cardDensity]);

  const gridGapClass = useMemo(() => {
    switch (cardDensity) {
      case 'compact': return 'gap-4';
      case 'comfortable': return 'gap-6';
      case 'spacious': return 'gap-8';
      default: return 'gap-6';
    }
  }, [cardDensity]);


  // User Guide & Interactive SEO Checklist states
  const [activeGuideSection, setActiveGuideSection] = useState<string>('intro');
  const [seoChecklist, setSeoChecklist] = useState({
    sitemapSubmitted: false,
    robotsBlockedPrivate: false,
    ogImageAdded: false,
    hreflangsVerified: false,
    cpanelUploaded: false,
    pSeoSitemapSync: false
  });

  // Programmatic SEO States
  const [seoPageBase, setSeoPageBase] = useState<string>('hairdressers');
  const [seoPageSlug, setSeoPageSlug] = useState<string>('[search_term]-in-[location]');
  const [seoPageArchiveTitle, setSeoPageArchiveTitle] = useState<string>('Best [search_term] in [location] - Expert Local Services');
  const [seoSearchTermsText, setSeoSearchTermsText] = useState<string>('hairdressers\nbarbers\nhair salons\nbeauty parlor\nmakeup artist');
  const [seoLocationsText, setSeoLocationsText] = useState<string>('dhaka\nchittagong\nsylhet\nkhulna');

  // Files dictionary for the Project Folder compiler (Cpanel deployment optimization)
  const [generatorFiles, setGeneratorFiles] = useState<Record<string, string>>({
    'app.js': `// TFS Bangladesh - Main Backend Engine\nconsole.log("Tradetool live engine starting...");`,
    'package.json': `{
  "name": "project-folder-generator",
  "version": "1.0.0",
  "description": "React UI tool with auto-extension convert function",
  "main": "app.js",
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "jszip": "^3.10.1",
    "file-saver": "^2.0.5"
  },
  "devDependencies": {
    "react-scripts": "5.0.1"
  },
  "license": "Apache-2.0"
}`,
    'index.html': `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TFS Bangladesh - Tradetool Workspace</title>
    <!-- Tailwind CSS Play CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
      body {
        background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
      }
    </style>
  </head>
  <body class="text-slate-200 min-h-screen flex flex-col items-center justify-center p-6 font-sans">
    <div class="max-w-2xl w-full bg-slate-900/95 rounded-2xl border border-indigo-500/20 p-8 shadow-2xl space-y-6 text-center backdrop-blur-md">
      
      <!-- Brand Logo / Indicator -->
      <div class="flex justify-center">
        <div class="p-3.5 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl text-indigo-455">
          <svg class="w-12 h-12 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        </div>
      </div>

      <div class="space-y-2">
        <h1 class="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
          TFS Bangladesh Workspace
        </h1>
        <p class="text-indigo-200/70 text-sm max-w-md mx-auto leading-relaxed">
          Your production-ready web application configurations, sitemaps, and rewrite rules have compiled successfully.
        </p>
      </div>

      <!-- Quick Action Status Info -->
      <div class="grid grid-cols-2 gap-4 text-left pt-4">
        <div class="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <div class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Crawl Access</div>
          <div class="text-emerald-450 font-semibold text-sm mt-1 text-emerald-400">● active / sitemap.xml</div>
        </div>
        <div class="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <div class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Server Engine</div>
          <div class="text-sky-450 font-semibold text-sm mt-1 text-sky-400">● active / .htaccess</div>
        </div>
      </div>

      <div class="p-4 bg-indigo-950/40 border border-indigo-500/10 rounded-xl text-left space-y-2">
        <h4 class="text-xs font-bold text-indigo-300 uppercase tracking-wide">Next steps for Deployment:</h4>
        <ul class="text-xs text-indigo-100/80 space-y-1 list-disc list-inside">
          <li>Upload these compiled folder contents directly inside <code class="bg-slate-800 px-1.5 py-0.5 rounded text-rose-450 font-mono font-semibold text-rose-300">public_html/</code> on cPanel.</li>
          <li>Your custom routing redirects are preloaded into <code class="bg-slate-800 px-1.5 py-0.5 rounded text-sky-450 font-mono font-semibold text-sky-300">.htaccess</code>.</li>
        </ul>
      </div>

      <!-- Interactive console status log -->
      <div class="text-left bg-slate-950 rounded-xl p-4 border border-slate-800 font-mono text-xs text-emerald-400 space-y-1">
        <div class="text-slate-500 text-[10px] uppercase font-bold border-b border-slate-900 pb-1.5 mb-1.5">Console Live Log:</div>
        <div id="log-output">&gt; Initialize main render loop...</div>
        <div id="log-status" class="text-sky-400">&gt; Loaded core package-folder files.</div>
      </div>

      <div class="text-xs text-slate-500 border-t border-slate-800/60 pt-4 flex items-center justify-between">
        <span>Tradetool Core Engine v1.0.0</span>
        <span class="text-indigo-400/50">www.tfsbd.com</span>
      </div>
    </div>

    <!-- Scripts Integration -->
    <script src="renderer.js"></script>
    <script src="app.js"></script>
    <script>
      // Test outputs from scripts are appended here in real time
      setTimeout(() => {
        const out = document.getElementById('log-output');
        if (out) out.innerHTML += "<br>&gt; app.js loaded successfully.";
      }, 550);
      setTimeout(() => {
        const status = document.getElementById('log-status');
        if (status) status.innerHTML += "<br>&gt; renderer.js initialized successfully.";
      }, 1100);
    </script>
  </body>
</html>`,
    'renderer.js': `// Renderer engine module\nconsole.log("Renderer is running properly.");`,
    '.htaccess': `# cPanel Apache Settings for absolute sub-directory routing of /tradetool\nRewriteEngine On\nRewriteBase /tradetool/\nRewriteRule ^index\\.html$ - [L]\nRewriteCond %{REQUEST_FILENAME} !-f\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteRule . /tradetool/index.html [L]`,
    'robots.txt': `User-agent: *\nDisallow: /api/private\nAllow: /\n\nSitemap: https://www.tfsbd.com/tradetool/sitemap.xml`,
    'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.tfsbd.com/tradetool/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`,
  });

  const [activeGeneratorFile, setActiveGeneratorFile] = useState<string>('package.json');
  const [generatorDomain, setGeneratorDomain] = useState<string>('https://www.tfsbd.com');
  const [generatorCpanelPath, setGeneratorCpanelPath] = useState<string>('tradetool');

  const handleDomainOrPathChange = (newDomain: string, newPath: string) => {
    setGeneratorDomain(newDomain);
    const cleanPath = newPath.replace(/^\/+/g, '').replace(/\/+$/g, '');
    setGeneratorCpanelPath(cleanPath);

    const formattedDomain = newDomain.trim().endsWith('/') ? newDomain.trim().slice(0, -1) : newDomain.trim();

    setGeneratorFiles(prev => {
      const updated = { ...prev };
      
      if (updated['.htaccess']) {
        updated['.htaccess'] = `# cPanel Apache Settings for absolute sub-directory routing of /${cleanPath}
RewriteEngine On
RewriteBase /${cleanPath}/
RewriteRule ^index\\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /${cleanPath}/index.html [L]`;
      }

      if (updated['robots.txt']) {
        const lines = updated['robots.txt'].split('\n');
        const mapIdx = lines.findIndex(l => l.toLowerCase().startsWith('sitemap:'));
        if (mapIdx !== -1) {
          lines[mapIdx] = `Sitemap: ${formattedDomain}/${cleanPath}/sitemap.xml`;
          updated['robots.txt'] = lines.join('\n');
        } else {
          updated['robots.txt'] = updated['robots.txt'] + `\nSitemap: ${formattedDomain}/${cleanPath}/sitemap.xml`;
        }
      }

      if (updated['sitemap.xml']) {
        updated['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${formattedDomain}/${cleanPath}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;
      }

      return updated;
    });
  };

  const [ogConfig, setOgConfig] = useState<OgMetaConfig>(DEFAULT_OG_CONFIG);
  
  // Language & Internationalization (hreflang) states
  const [hreflangs, setHreflangs] = useState<HreflangEntry[]>([
    { id: 'h1', lang: 'es', url: '/es/' },
    { id: 'h2', lang: 'fr', url: '/fr/' },
    { id: 'h3', lang: 'bn', url: '/bn/' }
  ]);
  const [newHreflangCode, setNewHreflangCode] = useState<string>('');
  const [newHreflangUrl, setNewHreflangUrl] = useState<string>('');
  const [generateSitemapHreflang, setGenerateSitemapHreflang] = useState<boolean>(true);
  const [generateMetaHreflang, setGenerateMetaHreflang] = useState<boolean>(true);
  
  // Open Graph Social Preview Crop Guidelines
  const [cropShowGrid, setCropShowGrid] = useState<boolean>(true);
  const [cropShowSafeZone, setCropShowSafeZone] = useState<boolean>(true);
  const [cropFocalY, setCropFocalY] = useState<number>(50);
  const [cropAspectPreset, setCropAspectPreset] = useState<string>('1200x630');
  const [cropFitMode, setCropFitMode] = useState<string>('cover');
  
  // Social Composer & Sharing states
  const [socialComposeMessage, setSocialComposeMessage] = useState<string>('Check out our stunning new website update! Prepped with fully compliant SEO and optimized structure. 🚀');
  const [instaLiked, setInstaLiked] = useState<boolean>(false);
  const [instaHeartPop, setInstaHeartPop] = useState<boolean>(false);
  const [copiedShareLink, setCopiedShareLink] = useState<string>('');
  
  const [copied, setCopied] = useState<boolean>(false);
  const [quickTipsOpen, setQuickTipsOpen] = useState<boolean>(true);

  // AI Agent States
  const [isAgentOpen, setIsAgentOpen] = useState<boolean>(false);
  const [agentInput, setAgentInput] = useState<string>('');
  const [agentMessages, setAgentMessages] = useState<Array<{
    id: string;
    role: 'user' | 'agent';
    text: string;
    timestamp: string;
    suggestion?: {
      title?: string;
      description?: string;
      keywords?: string;
      siteName?: string;
      imageAlt?: string;
    };
  }>>([
    {
      id: 'welcome',
      role: 'agent',
      text: "Hello! I am your AI SEO & Open Graph Copilot. 🤖\n\nI can help you audit your current metadata, brainstorm keywords, draft optimized titles/descriptions to increase search & social CTR, and even draft LinkedIn or Twitter posts!\n\nUse the quick actions below to get started, or ask me anything directly.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [agentLoading, setAgentLoading] = useState<boolean>(false);
  const [parsedSuggestion, setParsedSuggestion] = useState<any>(null);
  const [agentError, setAgentError] = useState<string | null>(null);

  const sendAgentMessage = async (textToSend: string, actionType?: string) => {
    const userMsgText = textToSend.trim() || (actionType === 'audit' ? 'Audit my current site SEO tags and give compliance recommendations.' : actionType === 'suggest' ? 'Brainstorm CTR-optimized meta suggestions for this page.' : 'Help me draft social sharing updates.');
    if (!userMsgText) return;
    
    setAgentError(null);
    const userMsgId = `user-${Date.now()}`;
    const userTimestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newUserMsg = {
      id: userMsgId,
      role: 'user' as const,
      text: userMsgText,
      timestamp: userTimestamp
    };

    setAgentMessages(prev => [...prev, newUserMsg]);
    setAgentInput('');
    setAgentLoading(true);

    try {
      // Build conversation history
      const history = agentMessages.map(m => ({
        role: m.role === 'agent' ? ('model' as const) : ('user' as const),
        parts: [{ text: m.text }]
      }));

      const context = {
        ogConfig,
        sitemapCount: sitemapEntries.length,
        robotsCount: robotsRules.length,
        websiteUrl
      };

      const response = await fetch('/api/gemini/agent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt: userMsgText,
          conversationHistory: history,
          action: actionType || 'chat',
          pageContext: context
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to communicate with the server-side AI model.');
      }

      const agentText = data.text || '';
      
      // Try to parse any JSON recommendation blocks
      let suggestion = undefined;
      const jsonRegex = /```json\s*(\{[\s\S]*?\})\s*```/;
      const match = agentText.match(jsonRegex);
      if (match) {
        try {
          const parsed = JSON.parse(match[1]);
          if (parsed.title || parsed.description || parsed.keywords) {
            suggestion = parsed;
            setParsedSuggestion(parsed);
          }
        } catch (e) {
          console.error("Failed to parse JSON suggestion block", e);
        }
      }

      const agentMsgId = `agent-${Date.now()}`;
      setAgentMessages(prev => [...prev, {
        id: agentMsgId,
        role: 'agent' as const,
        text: agentText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestion
      }]);

    } catch (err: any) {
      console.error(err);
      setAgentError(err.message || 'Error occurred while contacting AI Assistant.');
    } finally {
      setAgentLoading(false);
    }
  };

  const applyAiSuggestion = (suggestion: any) => {
    if (!suggestion) return;
    setOgConfig(prev => ({
      ...prev,
      title: suggestion.title || prev.title,
      description: suggestion.description || prev.description,
      keywords: suggestion.keywords || prev.keywords,
      siteName: suggestion.siteName || prev.siteName,
      imageAlt: suggestion.imageAlt || prev.imageAlt
    }));
    setParsedSuggestion(null);
    setImportStatus({
      type: 'success',
      message: 'Successfully applied AI-engineered meta suggestions to your Open Graph configuration!'
    });
  };

  // cPanel Server Credentials Integrations
  const [cpanelHostUrl, setCpanelHostUrl] = useState<string>('https://mirage.ihostman.com:2083');
  const [cpanelUsername, setCpanelUsername] = useState<string>('tfsbd');
  const [cpanelPassword, setCpanelPassword] = useState<string>('');
  const [cpanelServerName, setCpanelServerName] = useState<string>('Mirage');
  const [cpanelFtpHost, setCpanelFtpHost] = useState<string>('mirage.ihostman.com');
  const [cpanelNs1, setCpanelNs1] = useState<string>('ns15.ihostman.com (154.89.7.100)');
  const [cpanelNs2, setCpanelNs2] = useState<string>('ns16.ihostman.com (154.89.7.100)');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [deploymentStatus, setDeploymentStatus] = useState<Record<string, boolean>>({
    'app.js': false,
    'package.json': false,
    'index.html': false,
    'renderer.js': false,
    '.htaccess': false,
    'robots.txt': false,
    'sitemap.xml': false,
  });

  const downloadFileZillaXml = () => {
    try {
      // Base64 encode safe backup of password
      const safePass = cpanelPassword ? btoa(cpanelPassword) : '';
      const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<FileZilla3 version="3.62.2" platform="windows">
  <Servers>
    <Server>
      <Host>${cpanelFtpHost || 'mirage.ihostman.com'}</Host>
      <Port>21</Port>
      <Protocol>0</Protocol>
      <Type>0</Type>
      <User>${cpanelUsername || 'tfsbd'}</User>
      <Pass encoding="base64">${safePass}</Pass>
      <Logontype>1</Logontype>
      <Comments>Pre-configured FTP profile for TFS Bangladesh - cPanel Subdirectory routing</Comments>
      <LocalDir></LocalDir>
      <RemoteDir>1 0 11 public_html 10 ${generatorCpanelPath || 'tradetool'}</RemoteDir>
      <Name>${cpanelServerName || 'Mirage'} cPanel FTP (${cpanelUsername || 'tfsbd'})</Name>
    </Server>
  </Servers>
</FileZilla3>`.trim();

      const blob = new Blob([xmlContent], { type: 'application/xml' });
      const element = document.createElement('a');
      element.href = URL.createObjectURL(blob);
      element.download = `${cpanelUsername || 'tfsbd'}-filezilla-ftp.xml`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } catch (err) {
      console.error("Error exporting FileZilla XML:", err);
    }
  };

  // JSON-LD Schema states
  const [enableOrgSchema, setEnableOrgSchema] = useState<boolean>(true);
  const [enableWebSchema, setEnableWebSchema] = useState<boolean>(true);
  const [schemaOrgName, setSchemaOrgName] = useState<string>('TFS Bangladesh');
  const [schemaLogoUrl, setSchemaLogoUrl] = useState<string>('https://tfsbd.com/logo.png');
  const [schemaPhone, setSchemaPhone] = useState<string>('+8801700000000');
  const [schemaSocials, setSchemaSocials] = useState<string>('https://twitter.com/tfsbd, https://facebook.com/tfsbd');
  const [schemaWebName, setSchemaWebName] = useState<string>('TFS Bangladesh');
  const [schemaSitelinksSearch, setSchemaSitelinksSearch] = useState<boolean>(true);
  const [schemaCopied, setSchemaCopied] = useState<boolean>(false);

  // New item draft states
  const [newSitemapPath, setNewSitemapPath] = useState<string>('');
  const [newSitemapChangeFreq, setNewSitemapChangeFreq] = useState<ChangeFrequency>('weekly');
  const [newSitemapPriority, setNewSitemapPriority] = useState<number>(0.8);

  const [newRobotsUserAgent, setNewRobotsUserAgent] = useState<string>('*');
  const [newRobotsType, setNewRobotsType] = useState<'Allow' | 'Disallow'>('Disallow');
  const [newRobotsPath, setNewRobotsPath] = useState<string>('');

  // Import/Export States
  const [importStatus, setImportStatus] = useState<{type: 'success' | 'error'; message: string} | null>(null);

  // HTML Injector & Downloader States
  const [uploadedHtmlContent, setUploadedHtmlContent] = useState<string>(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TFS Bangladesh - Modern Web Application Workspace</title>
</head>
<body>
  <main id="app">
    <h1>Welcome to TFS Bangladesh</h1>
    <p>This is a high-performance web workspace built to optimize sitemaps, robots crawl protocols, and rich metadata embeds.</p>
  </main>
</body>
</html>`);
  const [uploadedFileName, setUploadedFileName] = useState<string>('index.html');
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [htmlNotification, setHtmlNotification] = useState<{type: 'success' | 'error' | 'info'; message: string} | null>(null);
  const [userPasteMode, setUserPasteMode] = useState<boolean>(false);

  // 4. Export full configuration to JSON
  const exportToJson = () => {
    const backupData = {
      generator: "sitemap-robots-og-generator-backup",
      version: "1.1",
      timestamp: new Date().toISOString(),
      websiteUrl,
      sitemapEntries,
      robotsRules,
      ogConfig,
      hreflangs,
      generateSitemapHreflang,
      generateMetaHreflang
    };
    
    const jsonString = JSON.stringify(backupData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `seo-all-in-one-config-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setImportStatus({
      type: 'success',
      message: 'Sitemap, Robots, and OG/Twitter metadata configurations successfully exported to JSON.'
    });
    setTimeout(() => setImportStatus(null), 4000);
  };

  // 5. Import full configuration from JSON
  const importFromJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    const file = e.target.files?.[0];
    if (!file) return;

    fileReader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        
        // Validation check for structure
        if (!parsed || typeof parsed !== 'object') {
          throw new Error('Invalid JSON structure.');
        }
        
        if (parsed.websiteUrl !== undefined && typeof parsed.websiteUrl === 'string') {
          setWebsiteUrl(parsed.websiteUrl);
        }
        
        if (Array.isArray(parsed.sitemapEntries)) {
          // validate entries briefly
          const validatedSitemaps = parsed.sitemapEntries.filter((item: any) => {
            return item && typeof item === 'object' && typeof item.path === 'string';
          });
          setSitemapEntries(validatedSitemaps);
        } else if (parsed.sitemapEntries !== undefined) {
          throw new Error('Sitemap entries block is invalid.');
        }
        
        if (Array.isArray(parsed.robotsRules)) {
          const validatedRobots = parsed.robotsRules.filter((item: any) => {
            return item && typeof item === 'object' && typeof item.path === 'string';
          });
          setRobotsRules(validatedRobots);
        } else if (parsed.robotsRules !== undefined) {
          throw new Error('Robots rules block is invalid.');
        }

        if (parsed.ogConfig && typeof parsed.ogConfig === 'object') {
          setOgConfig({
            ...DEFAULT_OG_CONFIG,
            ...parsed.ogConfig
          });
        }
        
        if (Array.isArray(parsed.hreflangs)) {
          const validatedHrefs = parsed.hreflangs.filter((item: any) => {
            return item && typeof item === 'object' && typeof item.lang === 'string';
          });
          setHreflangs(validatedHrefs);
        }
        
        if (parsed.generateSitemapHreflang !== undefined) {
          setGenerateSitemapHreflang(Boolean(parsed.generateSitemapHreflang));
        }
        
        if (parsed.generateMetaHreflang !== undefined) {
          setGenerateMetaHreflang(Boolean(parsed.generateMetaHreflang));
        }
        
        setImportStatus({
          type: 'success',
          message: 'All-in-one SEO and Open Graph configuration successfully restored!'
        });
        setTimeout(() => setImportStatus(null), 5000);
      } catch (err: any) {
        setImportStatus({
          type: 'error',
          message: `Failed to import JSON: ${err.message || 'Malformed backup file.'}`
        });
        setTimeout(() => setImportStatus(null), 6000);
      }
    };
    
    fileReader.readAsText(file);
    // Reset input value so same file can be selected again
    e.target.value = '';
  };

  // Add custom domain to selector list
  const handleAddNewDomain = (e: React.FormEvent) => {
    e.preventDefault();
    const rawInput = customDomainInput.trim();
    if (!rawInput) return;
    
    // Check if the input is a properly formatted URL
    let testUrl = rawInput;
    if (!/^https?:\/\//i.test(testUrl)) {
      testUrl = 'https://' + testUrl;
    }

    let isUrlValid = false;
    let hostnameStr = '';
    try {
      const parsed = new URL(testUrl);
      hostnameStr = parsed.hostname;
      // Hostname should contain at least a dot (e.g. site.com) unless it is localhost or contains local test addresses
      if (hostnameStr && (hostnameStr.includes('.') || hostnameStr === 'localhost')) {
        isUrlValid = true;
      }
    } catch {
      isUrlValid = false;
    }

    // Secondary regex check for common format validity:
    const domainPattern = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d+)?(\/.*)?$/;
    const isLocal = /^(https?:\/\/)?localhost(:\d+)?(\/.*)?$/i.test(rawInput);

    if (!isUrlValid && !isLocal && !domainPattern.test(rawInput)) {
      setDomainInputError(true);
      setImportStatus({
        type: 'error',
        message: `Oops! "${rawInput}" is not a properly formatted URL or domain. Please use a valid format (e.g., "example.com" or "https://sub.my-site.org").`
      });
      setTimeout(() => {
        setImportStatus(prev => prev?.type === 'error' ? null : prev);
      }, 5000);
      return;
    }

    setDomainInputError(false);
    let sanitizedDomain = testUrl;
    if (sanitizedDomain.endsWith('/')) {
      sanitizedDomain = sanitizedDomain.slice(0, -1);
    }

    if (!domainsList.includes(sanitizedDomain)) {
      setDomainsList([...domainsList, sanitizedDomain]);
    }
    setWebsiteUrl(sanitizedDomain);
    
    // Synchronize generator domain state
    handleDomainOrPathChange(sanitizedDomain, generatorCpanelPath);
    
    setCustomDomainInput('');
    
    setImportStatus({
      type: 'success',
      message: `Domain "${sanitizedDomain}" successfully validated & registered!`
    });
    setTimeout(() => {
      setImportStatus(prev => prev?.type === 'success' && prev.message.includes(sanitizedDomain) ? null : prev);
    }, 4000);
  };

  // 1. Generate Raw Sitemap XML
  const generatedXml = useMemo(() => {
    const formattedBaseUrl = websiteUrl.endsWith('/') ? websiteUrl.slice(0, -1) : websiteUrl;
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    if (generateSitemapHreflang && hreflangs.length > 0) {
      xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
      xml += `        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;
    } else {
      xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
    }
    
    sitemapEntries.forEach((entry) => {
      let path = entry.path;
      if (!path.startsWith('/')) {
        path = '/' + path;
      }
      const absoluteUrl = `${formattedBaseUrl}${path}`;
      xml += `  <url>\n`;
      xml += `    <loc>${absoluteUrl}</loc>\n`;
      xml += `    <lastmod>${entry.lastmod}</lastmod>\n`;
      xml += `    <changefreq>${entry.changefreq}</changefreq>\n`;
      xml += `    <priority>${entry.priority.toFixed(1)}</priority>\n`;
      
      if (generateSitemapHreflang && hreflangs.length > 0) {
        // Self referencing
        xml += `    <xhtml:link rel="alternate" hreflang="${ogConfig.htmlLang || 'en'}" href="${absoluteUrl}" />\n`;
        // Each translation mapping
        hreflangs.forEach((alt) => {
          let fullAltUrl;
          if (alt.url.startsWith('http')) {
            fullAltUrl = alt.url;
          } else {
            const cleanAltPath = alt.url.endsWith('/') ? alt.url.slice(0, -1) : alt.url;
            const cleanEntryPath = entry.path.startsWith('/') ? entry.path.slice(1) : entry.path;
            fullAltUrl = `${formattedBaseUrl}${cleanAltPath}/${cleanEntryPath}`;
          }
          xml += `    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${fullAltUrl}" />\n`;
        });
      }
      xml += `  </url>\n`;
    });
    
    xml += `</urlset>`;
    return xml;
  }, [websiteUrl, sitemapEntries, generateSitemapHreflang, hreflangs, ogConfig.htmlLang]);

  // 2. Generate Raw Robots.txt Configuration
  const generatedRobotsTxt = useMemo(() => {
    const formattedBaseUrl = websiteUrl.endsWith('/') ? websiteUrl.slice(0, -1) : websiteUrl;
    let robots = `# https://www.robotstxt.org/robotstxt.html\n`;
    robots += `# Directives are case sensitive and parsed top-down\n\n`;

    // Group rules by user-agent
    const rulesByUserAgent: { [key: string]: RobotsRule[] } = {};
    robotsRules.forEach((rule) => {
      const ua = rule.userAgent.trim() || '*';
      if (!rulesByUserAgent[ua]) {
        rulesByUserAgent[ua] = [];
      }
      rulesByUserAgent[ua].push(rule);
    });

    Object.entries(rulesByUserAgent).forEach(([ua, rules]) => {
      robots += `User-agent: ${ua}\n`;
      rules.forEach((rule) => {
        robots += `${rule.type}: ${rule.path || '/'}\n`;
      });
      robots += `\n`;
    });

    // Add Sitemap association
    robots += `# Link to XML sitemap\n`;
    robots += `Sitemap: ${formattedBaseUrl}/sitemap.xml\n`;
    return robots;
  }, [websiteUrl, robotsRules]);

  // 6. Generate Raw Open Graph and X Card HTML Tags
  const generatedOgHtml = useMemo(() => {
    const formattedBaseUrl = websiteUrl.endsWith('/') ? websiteUrl.slice(0, -1) : websiteUrl;
    let html = `<!-- Standard SEO Meta Tags -->\n`;
    if (ogConfig.keywords) {
      html += `<meta name="keywords" content="${ogConfig.keywords}" />\n`;
    }
    
    // Primary HTML Language instruction
    html += `\n<!-- Language & localization Settings -->\n`;
    html += `<!-- [Notice] Configure your root tag to: <html lang="${ogConfig.htmlLang || 'en'}"> -->\n`;
    if (ogConfig.ogLocale) {
      html += `<meta property="og:locale" content="${ogConfig.ogLocale}" />\n`;
    }
    if (ogConfig.alternateLocales && ogConfig.alternateLocales.length > 0) {
      ogConfig.alternateLocales.forEach((loc) => {
        if (loc.trim()) {
          html += `<meta property="og:locale:alternate" content="${loc.trim()}" />\n`;
        }
      });
    }

    if (generateMetaHreflang && hreflangs.length > 0) {
      html += `\n<!-- Multi-Language hreflang Alternate URLs -->\n`;
      hreflangs.forEach((alt) => {
        let fullAltUrl;
        if (alt.url.startsWith('http')) {
          fullAltUrl = alt.url;
        } else {
          const cleanAltPath = alt.url.startsWith('/') ? alt.url : '/' + alt.url;
          fullAltUrl = `${formattedBaseUrl}${cleanAltPath}`;
        }
        html += `<link rel="alternate" hreflang="${alt.lang}" href="${fullAltUrl}" />\n`;
      });
    }

    html += `\n<!-- Open Graph / Facebook / LinkedIn Meta Tags -->\n`;
    html += `<meta property="og:type" content="${ogConfig.type}" />\n`;
    html += `<meta property="og:title" content="${ogConfig.title}" />\n`;
    html += `<meta property="og:description" content="${ogConfig.description}" />\n`;
    
    // Calculate page url
    let pageUrl = ogConfig.url;
    if (!pageUrl.startsWith('http')) {
      pageUrl = `${formattedBaseUrl}${pageUrl.startsWith('/') ? '' : '/'}${pageUrl}`;
    }
    html += `<meta property="og:url" content="${pageUrl}" />\n`;
    html += `<meta property="og:site_name" content="${ogConfig.siteName}" />\n`;
    
    if (ogConfig.imageUrl) {
      html += `<meta property="og:image" content="${ogConfig.imageUrl}" />\n`;
    }
    if (ogConfig.imageAlt) {
      html += `<meta property="og:image:alt" content="${ogConfig.imageAlt}" />\n`;
    }

    html += `\n<!-- X (formerly Twitter) Card Meta Tags -->\n`;
    html += `<meta name="twitter:card" content="${ogConfig.twitterCard}" />\n`;
    if (ogConfig.twitterSite) {
      html += `<meta name="twitter:site" content="${ogConfig.twitterSite}" />\n`;
    }
    if (ogConfig.twitterCreator) {
      html += `<meta name="twitter:creator" content="${ogConfig.twitterCreator}" />\n`;
    }
    html += `<meta name="twitter:title" content="${ogConfig.title}" />\n`;
    html += `<meta name="twitter:description" content="${ogConfig.description}" />\n`;
    if (ogConfig.imageUrl) {
      html += `<meta name="twitter:image" content="${ogConfig.imageUrl}" />\n`;
    }

    return html;
  }, [websiteUrl, ogConfig, generateMetaHreflang, hreflangs]);

  // .htaccess content generator
  const generatedHtaccess = useMemo(() => {
    let code = `# .htaccess File Generated by TFS PRO SEO Suite\n`;
    code += `# Target URL: ${websiteUrl}\n`;
    code += `# Generation Date: ${new Date().toISOString().split('T')[0]}\n\n`;

    code += `RewriteEngine On\n\n`;

    if (htaccessHttpsRedirect) {
      code += `# Redirect HTTP to HTTPS\n`;
      code += `RewriteCond %{HTTPS} off\n`;
      code += `RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]\n\n`;
    }

    if (htaccessWwwRedirect === 'www') {
      code += `# Redirect Non-WWW to WWW\n`;
      code += `RewriteCond %{HTTP_HOST} !^www\\. [NC]\n`;
      code += `RewriteRule ^(.*)$ https://www.%{HTTP_HOST}%{REQUEST_URI} [L,R=301]\n\n`;
    } else if (htaccessWwwRedirect === 'non-www') {
      code += `# Redirect WWW to Non-WWW\n`;
      code += `RewriteCond %{HTTP_HOST} ^www\\.(.+) [NC]\n`;
      code += `RewriteRule ^(.*)$ https://%1%{REQUEST_URI} [L,R=301]\n\n`;
    }

    if (htaccessSpaRedirect) {
      const folder = htaccessSpaSubfolder.trim().replace(/^\/+/g, '').replace(/\/+$/g, '');
      const basePath = folder ? `/${folder}/` : '/';
      code += `# SPA Routing for Custom Subfolder (${basePath})\n`;
      if (folder) {
        code += `RewriteBase /${folder}/\n`;
        code += `RewriteRule ^index\\.html$ - [L]\n`;
        code += `RewriteCond %{REQUEST_FILENAME} !-f\n`;
        code += `RewriteCond %{REQUEST_FILENAME} !-d\n`;
        code += `RewriteRule . /${folder}/index.html [L]\n\n`;
      } else {
        code += `RewriteBase /\n`;
        code += `RewriteRule ^index\\.html$ - [L]\n`;
        code += `RewriteCond %{REQUEST_FILENAME} !-f\n`;
        code += `RewriteCond %{REQUEST_FILENAME} !-d\n`;
        code += `RewriteRule . /index.html [L]\n\n`;
      }
    }

    if (htaccessBlockBadBots) {
      code += `# Block Aggressive Bad Bots and Scrapers\n`;
      code += `RewriteCond %{HTTP_USER_AGENT} (ahrefsbot|semrushbot|dotbot|rogerbot|mj12bot|copyscape|crawly) [NC]\n`;
      code += `RewriteRule .* - [F,L]\n\n`;
    }

    if (htaccessSecurityHeaders) {
      code += `# Extra Security Headers\n`;
      code += `<IfModule mod_headers.c>\n`;
      code += `  Header set X-Frame-Options "SAMEORIGIN"\n`;
      code += `  Header set X-Content-Type-Options "nosniff"\n`;
      code += `  Header set Referrer-Policy "no-referrer-when-downgrade"\n`;
      code += `  Header set Content-Security-Policy "upgrade-insecure-requests"\n`;
      code += `</IfModule>\n\n`;
    }

    if (htaccessGzip) {
      code += `# Enable Gzip Compression (mod_deflate)\n`;
      code += `<IfModule mod_deflate.c>\n`;
      code += `  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json\n`;
      code += `</IfModule>\n\n`;
    }

    if (htaccessCaching) {
      code += `# Browser Caching Headers (Expires)\n`;
      code += `<IfModule mod_expires.c>\n`;
      code += `  ExpiresActive On\n`;
      code += `  ExpiresDefault "access plus 1 month"\n`;
      code += `  ExpiresByType image/x-icon "access plus 1 year"\n`;
      code += `  ExpiresByType image/jpeg "access plus 1 year"\n`;
      code += `  ExpiresByType image/png "access plus 1 year"\n`;
      code += `  ExpiresByType image/gif "access plus 1 year"\n`;
      code += `  ExpiresByType text/css "access plus 1 month"\n`;
      code += `  ExpiresByType application/javascript "access plus 1 month"\n`;
      code += `</IfModule>\n\n`;
    }

    return code;
  }, [
    websiteUrl,
    htaccessHttpsRedirect,
    htaccessWwwRedirect,
    htaccessSpaRedirect,
    htaccessSpaSubfolder,
    htaccessBlockBadBots,
    htaccessSecurityHeaders,
    htaccessGzip,
    htaccessCaching
  ]);

  // Get all unique user agents for the crawler simulation selector
  const uniqueUserAgents = useMemo(() => {
    const agents = new Set<string>(['*', 'Googlebot', 'BadBot', 'Bingbot', 'YandexBot']);
    robotsRules.forEach(rule => {
      if (rule.userAgent && rule.userAgent.trim()) {
        agents.add(rule.userAgent.trim());
      }
    });
    return Array.from(agents);
  }, [robotsRules]);

  // Merge default simulation paths with client-added sitemap entries
  const simulatedTree = useMemo(() => {
    const items = [...SIMULATED_SITES_TREE];
    const existingPaths = new Set(items.map(item => item.path));

    sitemapEntries.forEach(entry => {
      const cleanPath = entry.path.trim();
      if (cleanPath && !existingPaths.has(cleanPath)) {
        const segments = cleanPath.split('/').filter(Boolean);
        const level = segments.length;
        items.push({
          path: cleanPath,
          name: `${cleanPath} (Dynamic Sitemap Route)`,
          level: Math.max(1, level),
          isFolder: false
        });
        existingPaths.add(cleanPath);
      }
    });

    // Sort to keep sub-paths grouped under parent directories
    items.sort((a, b) => a.path.localeCompare(b.path));
    return items;
  }, [sitemapEntries]);

  // Check path crawl permission with Robots.txt rules matching algorithm
  const checkPathIndexability = (path: string, userAgent: string) => {
    const applicableRules = robotsRules.filter(r => {
      const rUa = r.userAgent.trim().toLowerCase();
      const targetUa = userAgent.trim().toLowerCase();
      return rUa === targetUa || rUa === '*';
    });

    if (applicableRules.length === 0) {
      return {
        allowed: true,
        explanation: "No matching rules for this crawler. Defaults to Allowed."
      };
    }

    const matches = applicableRules.filter(rule => {
      const rulePath = rule.path.trim();
      if (rulePath === '/') {
        return true;
      }
      return path.startsWith(rulePath);
    });

    if (matches.length === 0) {
      return {
        allowed: true,
        explanation: "No specific paths disallow this prefix. Crawler can index."
      };
    }

    // Sort by length of rule.path descending (longest specific match wins)
    matches.sort((a, b) => {
      const lenA = a.path.trim().length;
      const lenB = b.path.trim().length;
      if (lenA !== lenB) {
        return lenB - lenA; // longer path is higher priority
      }
      // Specific bot is preferred over global '*' matching
      const aIsStar = a.userAgent.trim() === '*';
      const bIsStar = b.userAgent.trim() === '*';
      if (aIsStar !== bIsStar) {
        return aIsStar ? 1 : -1;
      }
      return 0;
    });

    const bestRule = matches[0];
    const allowed = bestRule.type === 'Allow';

    return {
      allowed,
      matchedRule: bestRule,
      explanation: allowed
        ? `Overridden by Allow rule: "${bestRule.type}: ${bestRule.path}"`
        : `Blocked by Disallow rule: "${bestRule.type}: ${bestRule.path}"`
    };
  };

  // Generate Organization and Website JSON-LD Schema
  const generatedJsonLd = useMemo(() => {
    const schemas: any[] = [];
    const formattedBaseUrl = websiteUrl.endsWith('/') ? websiteUrl : websiteUrl + '/';

    if (enableOrgSchema) {
      const orgSchema: any = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": schemaOrgName || ogConfig.siteName || "TFS Bangladesh",
        "url": websiteUrl,
      };
      if (schemaLogoUrl) {
        orgSchema["logo"] = schemaLogoUrl;
      }
      if (schemaPhone) {
        orgSchema["contactPoint"] = {
          "@type": "ContactPoint",
          "telephone": schemaPhone,
          "contactType": "customer service"
        };
      }
      const socialList = schemaSocials
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0);
      if (socialList.length > 0) {
        orgSchema["sameAs"] = socialList;
      }
      schemas.push(orgSchema);
    }

    if (enableWebSchema) {
      const webSchema: any = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": schemaWebName || ogConfig.siteName || "TFS Bangladesh",
        "url": websiteUrl,
      };
      if (schemaSitelinksSearch) {
        webSchema["potentialAction"] = {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": `${formattedBaseUrl}?q={search_term_string}`
          },
          "query-input": "required name=search_term_string"
        };
      }
      schemas.push(webSchema);
    }

    if (schemas.length === 0) return '';
    
    const outputData = schemas.length === 1 ? schemas[0] : schemas;
    return `<script type="application/ld+json">\n${JSON.stringify(outputData, null, 2)}\n</script>`;
  }, [
    enableOrgSchema,
    enableWebSchema,
    schemaOrgName,
    websiteUrl,
    schemaLogoUrl,
    schemaPhone,
    schemaSocials,
    schemaWebName,
    schemaSitelinksSearch,
    ogConfig.siteName
  ]);

  // Programmatic SEO URL structure generator
  const generatedUrls = useMemo(() => {
    const terms = seoSearchTermsText.split('\n').map(t => t.trim()).filter(Boolean);
    const locs = seoLocationsText.split('\n').map(l => l.trim()).filter(Boolean);
    const list: { url: string; title: string; term: string; location: string }[] = [];
    
    terms.forEach(term => {
      locs.forEach(loc => {
        const slugifiedTerm = term.toLowerCase().replace(/\s+/g, '-');
        const slugifiedLoc = loc.toLowerCase().replace(/\s+/g, '-');
        
        const finalSlug = seoPageSlug
          .replace(/\[search_term\]/g, slugifiedTerm)
          .replace(/\[location\]/g, slugifiedLoc);
          
        const finalTitle = seoPageArchiveTitle
          .replace(/\[search_term\]/g, term)
          .replace(/\[location\]/g, loc);
          
        list.push({
          url: `${websiteUrl}/${seoPageBase}/${finalSlug}`,
          title: finalTitle,
          term,
          location: loc
        });
      });
    });
    return list;
  }, [websiteUrl, seoPageBase, seoPageSlug, seoPageArchiveTitle, seoSearchTermsText, seoLocationsText]);

  const searchTermsCount = useMemo(() => seoSearchTermsText.split('\n').map(t => t.trim()).filter(Boolean).length, [seoSearchTermsText]);
  const locationsCount = useMemo(() => seoLocationsText.split('\n').map(l => l.trim()).filter(Boolean).length, [seoLocationsText]);
  const itemsPerPage = 6;
  const totalPseoPages = useMemo(() => Math.ceil(generatedUrls.length / itemsPerPage), [generatedUrls.length]);
  const paginatedUrls = useMemo(() => generatedUrls.slice(pseoPage * itemsPerPage, (pseoPage + 1) * itemsPerPage), [generatedUrls, pseoPage]);

  // Dynamic JSON manifest of attached files
  const generatedAttachmentsJson = useMemo(() => {
    const manifest = attachedFiles.map(f => ({
      name: f.name,
      type: f.type,
      size: `${(f.size / 1024).toFixed(2)} KB`,
      isBinary: f.isBinary
    }));
    return JSON.stringify(manifest, null, 2);
  }, [attachedFiles]);

  // Dynamic Markdown User Guide & Application Description
  const generatedUserGuideMd = useMemo(() => {
    return `# 🚀 PRO SEO Suite & Deployment Toolkit — USER GUIDE & DOCS

Welcome to the ultimate **SEO & Search Indexation Suite**. This utility equips search engine optimization specialists, developers, and local businesses with the professional tools required to author, audit, validate, and package production-ready SEO files.

---

## 📂 TABLE OF CONTENTS
1. **Application Overview**
2. **Tab-by-Tab Feature Reference**
   - 🗺️ Sitemap.xml Builder
   - 🤖 Robots.txt Configurator
   - 🛡️ Apache .htaccess Redirects & Performance
   - 🏷️ Social Meta & Open Graph Tags
   - ⚡ Programmatic SEO (P-SEO) Engine
   - 📦 Workspace ZIP Packager
3. **🔑 cPanel & Production Deployment Guide**
4. **💡 Search Crawler Indexation Best Practices**

---

## 1. 🌟 APPLICATION OVERVIEW
This application is designed to bypass the complexity of manual SEO asset authoring. Under a single high-fidelity workspace, you can design full-scale sitemaps, robots.txt directives, cross-platform metadata tags, and instantly generate **thousands of localized programmatic landing pages**. Once finished, the tool packages all assets into a standard directory tree structure, ready for single-click deployment to any hosting service, including **cPanel public_html**, Apache, Nginx, or standard Static Web Servers.

---

## 2. 🗺️ SITEMAP.XML BUILDER
The **Sitemap Builder** allows you to structure the search map of your website so search crawlers can index every corner of your domain.

### Key Capabilities:
* **Custom Priority & Changefreq**: Set crawling frequency (Daily, Weekly, Monthly) and weighting (0.1 to 1.0) per route.
* **Hreflang Multilingual Injection**: Add localized translation alternates (\`en-US\`, \`es-ES\`, \`bn-BD\`, etc.) to inform Google of multilingual variants.
* **Bulk Imports**: Paste existing URLs to quickly bootstrap sitemap files.
* **XML Validation**: Live checks to ensure correct tag format and date structures.

---

## 3. 🤖 ROBOTS.TXT CONFIGURATOR
Control what search crawlers can and cannot access. The **Robots.txt** rules avoid crawler budget wastage by blocking high-overhead or private directories.

### Directives Explained:
* **User-Agent**: Specify which crawler the block rules apply to (e.g., \`*\` for all, \`Googlebot\`, \`Bingbot\`).
* **Disallow**: Tell crawlers to skip specific directories (e.g., \`/admin/\`, \`/api/\`, \`/temp/\`).
* **Allow**: Permit indexing of subfolders within disallowed directories.
* **Sitemap Directive**: Automatically appends the absolute Sitemap URL to the bottom so crawlers locate it instantly.

---

## 4. 🛡️ APACHE .HTACCESS REDIRECTS & PERFORMANCE
Configure your server-side routing and cache controls for lightning-fast speeds and strict SEO rules.

### Features Supported:
* **Enforce HTTPS (SSL)**: Auto-redirects insecure HTTP clients to secure, search-trusted HTTPS.
* **www Canonicalization**: Forces non-www or www versions of your domain to prevent duplicate indexing.
* **React SPA Routing Fallback**: Instructs the server to serve \`index.html\` for deep front-end routes, bypassing 404 errors on cPanel.
* **Gzip Compression**: Compresses HTML, JavaScript, and CSS on-the-fly using \`mod_deflate\`.
* **Browser Caching (Expires)**: Leverages client-side storage to minimize server hits and increase speed.
* **Security Headers**: Block frame-jacking and MIME-type sniffing.

---

## 5. 🏷️ SOCIAL META & OPEN GRAPH TAGS
Design the look of your website when shared across social channels like Slack, X (Twitter), Facebook, and LinkedIn.

### Essential Metadata:
* **Title & Description Tags**: Custom text limits conforming to standard search snippets (under 60 characters for titles, under 160 characters for descriptions).
* **Open Graph (og:) Tags**: Control rich preview title, description, and high-resolution thumbnail images for Facebook/Slack.
* **X Cards (twitter:card)**: Select layout formats (\`summary_large_image\`) optimized for X/Twitter feeds.

---

## 6. ⚡ PROGRAMMATIC SEO (P-SEO) ENGINE
Programmatic SEO is the gold standard for scaling local search traffic. By entering seed search terms and localized target areas, the **P-SEO Engine** cross-multiplies lists to design specific landing-page routes.

### Multiplication Workflow:
1. **Define SEO Page Base**: Set your base root directory (e.g., \`hairdressers\`).
2. **Define Slug Template**: Custom map using variables like \`[search_term]-in-[location]\`.
3. **Bulk Input Words**: Write your keywords (e.g. \`barbers, hair salons\`) and locations (e.g. \`dhaka, chittagong\`).
4. **Generate Pages**: The system designs responsive preview cards, counts elements, and provides a single-click button to synchronize **all generated URLs directly into your active Sitemap**.

---

## 7. 📦 WORKSPACE ZIP PACKAGER
Compile all configurations, text scripts, markup templates, and assets into a single clean ZIP folder.

### Packaged File Structure:
* \`/sitemap.xml\` — Canonical structured XML search map.
* \`/robots.txt\` — Access controller rules pointing to the sitemap.
* \`/.htaccess\` — Server redirection and canonicalization controls.
* \`/meta-tags.html\` — Readymade header tags to copy directly into \`<head>\`.
* \`/package.json\` — Dependency configurations for advanced setups.
* \`/pseo-pages.json\` — Full roster of P-SEO URLs, titles, and target terms.

---

## 8. 🔑 CPANEL & PRODUCTION DEPLOYMENT GUIDE
To bring your generated files live using cPanel hosting, follow these simple steps:

1. **Extract ZIP File**: Compile and download your customized SEO package ZIP using the green compiler button.
2. **Open cPanel File Manager**: Log in to your hosting account, locate the File Manager, and enter the **\`public_html\`** directory.
3. **Upload Files**: Upload \`sitemap.xml\`, \`robots.txt\`, and \`.htaccess\` directly to the root of \`public_html\`.
4. **Insert Metadata**: Open your index HTML file and paste the contents of \`meta-tags.html\` within the \`<head> ... </head>\` boundaries.
5. **Verify Indexation**: Check access via \`https://yourdomain.com/sitemap.xml\` in your web browser.

### 🗄️ 8.1. Running SQL Queries on cPanel MySQL Server ("localhost")
In cPanel, your database server runs on **\`localhost\`**. Below are the step-by-step methods and ready-to-run suggested code snippets to establish connection and execute SQL queries on the local server.

#### A. Direct SQL Execution via cPanel (phpMyAdmin)
1. Log into your **cPanel Dashboard**.
2. Under the **Databases** section, click on **phpMyAdmin**.
3. Select your database name from the left navigation tree.
4. Click on the **SQL** tab in the top menu.
5. Paste your SQL script (e.g., creating tables or seeding data) and click **Go** to execute.

#### B. Suggested Code - PHP (PDO Connection)
PHP is natively supported by cPanel. Use PDO to connect to \`localhost\` and run queries safely:

\`\`\`php
<?php
$host = 'localhost';
$dbname = 'your_database_name'; // Replace with cPanel database name
$username = 'your_database_user'; // Replace with cPanel database user
$password = 'your_user_password'; // Replace with user password

try {
    // Establish connection to localhost MySQL
    $pdo = new PDO("mysql:host=\$host;dbname=\$dbname;charset=utf8", \$username, \$password, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);
    
    // Sample Query 1: Create a system table if not exists
    \$sql_create = "CREATE TABLE IF NOT EXISTS seo_logs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        url_path VARCHAR(255) NOT NULL,
        hits INT DEFAULT 1,
        last_accessed TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );";
    \$pdo->exec(\$sql_create);
    
    // Sample Query 2: Insert or update log entry
    \$sql_insert = "INSERT INTO seo_logs (url_path, hits) 
                   VALUES (:path, 1) 
                   ON DUPLICATE KEY UPDATE hits = hits + 1";
    \$stmt = \$pdo->prepare(\$sql_insert);
    \$stmt->execute([':path' => '/home']);
    
    // Sample Query 3: Fetch logs
    \$stmt = \$pdo->query("SELECT * FROM seo_logs ORDER BY hits DESC LIMIT 10");
    \$results = \$stmt->fetchAll();
    
    echo "Successfully connected to localhost and ran query. Hits count: " . count(\$results);
} catch (PDOException \$e) {
    die("Database Connection Error on localhost: " . \$e->getMessage());
}
?>
\`\`\`

#### C. Suggested Code - Node.js (mysql2 Connection)
If you run a Node.js webapp through cPanel's **Setup Node.js App** module:

\`\`\`javascript
const mysql = require('mysql2/promise');

async function runLocalQueries() {
  const connectionConfig = {
    host: 'localhost',
    user: 'your_database_user',     // Created in MySQL Databases wizard
    password: 'your_user_password',
    database: 'your_database_name',
    port: 3306
  };

  try {
    // Connect to local cPanel MySQL server
    const connection = await mysql.createConnection(connectionConfig);
    console.log('Connected to local cPanel MySQL server at localhost!');

    // Run custom SQL query
    const [rows, fields] = await connection.execute(
      'SELECT id, name, size FROM attached_files_manifest LIMIT 5'
    );
    console.log('Query results:', rows);
    
    await connection.end();
  } catch (error) {
    console.error('Error executing query on localhost:', error);
  }
}

runLocalQueries();
\`\`\`

---

## 9. 💡 SEARCH CRAWLER INDEXATION BEST PRACTICES
* **Consistency**: Ensure URLs in \`sitemap.xml\` exactly match your live pages. Ensure HTTPS protocol is uniform.
* **Keep Fresh**: Update the \`<lastmod>\` tag in your sitemap whenever publishing significant modifications.
* **No Noindex Loops**: Never block a URL in \`robots.txt\` that you are also submitting as indexed inside \`sitemap.xml\`.
* **Crawl Budget**: Disallow admin sections and duplicate query string paths to direct Googlebot exclusively to high-value pages.
`;
  }, [websiteUrl, seoPageBase, seoPageSlug, seoPageArchiveTitle, seoSearchTermsText, seoLocationsText, generatedUrls]);


  // 3. Validation Logic (Audit)
  const validationIssues = useMemo<ValidationIssue[]>(() => {
    const issues: ValidationIssue[] = [];

    // General validations
    if (!websiteUrl) {
      issues.push({
        type: 'error',
        message: 'Website root URL cannot be empty.',
        source: 'both',
      });
    } else {
      try {
        const urlObj = new URL(websiteUrl);
        if (urlObj.protocol !== 'http:' && urlObj.protocol !== 'https:') {
          issues.push({
            type: 'error',
            message: 'Invalid protocol. URL must start with http:// or https://',
            source: 'both',
          });
        }
      } catch (err) {
        issues.push({
          type: 'error',
          message: 'Website URL is not valid (e.g., https://example.com).',
          source: 'both',
        });
      }
    }

    // Sitemap specific validations
    if (sitemapEntries.length === 0) {
      issues.push({
        type: 'warning',
        message: 'Your sitemap is empty. Google prefers sitemaps with at least the home page (/).',
        source: 'sitemap',
      });
    }

    // Check duplicate sitemap locations
    const paths = sitemapEntries.map(e => e.path);
    const duplicates = paths.filter((path, index) => paths.indexOf(path) !== index);
    if (duplicates.length > 0) {
      issues.push({
        type: 'warning',
        message: `Duplicate paths found: "${Array.from(new Set(duplicates)).join(', ')}". Duplicates are disregarded by crawlers.`,
        source: 'sitemap',
      });
    }

    // Priority checks
    const hasHighPriorities = sitemapEntries.filter((e) => e.priority === 1.0);
    if (hasHighPriorities.length > 3) {
      issues.push({
        type: 'warning',
        message: 'Multiple entries (greater than 3) have maximum priority (1.0). Limit maximum priority to main pages to help crawlers understand relative importance.',
        source: 'sitemap',
      });
    }

    // Robots specific validations
    if (robotsRules.length === 0) {
      issues.push({
        type: 'warning',
        message: 'Without any robots.txt rules, search engine bots will scan all folders.',
        source: 'robots',
      });
    }

    const blockAllRule = robotsRules.find((r) => r.userAgent === '*' && r.type === 'Disallow' && r.path === '/');
    if (blockAllRule) {
      issues.push({
        type: 'error',
        message: 'CRITICAL SEO BLOCKED: You are disallowing indexation of the entire website (Disallow: /) for User-agent "*".',
        source: 'robots',
      });
    }

    // Open Graph / metadata specific validations
    if (!ogConfig.title || ogConfig.title.trim() === '') {
      issues.push({
        type: 'error',
        message: 'Open Graph title is empty. Social networks need a clear page title.',
        source: 'metadata'
      });
    } else if (ogConfig.title.length > 60) {
      issues.push({
        type: 'warning',
        message: `Open Graph title is long (${ogConfig.title.length} chars). Most social networks truncate titles longer than 60 characters.`,
        source: 'metadata'
      });
    }

    if (!ogConfig.description || ogConfig.description.trim() === '') {
      issues.push({
        type: 'error',
        message: 'Open Graph description is missing. Clear summaries increase click-through rates.',
        source: 'metadata'
      });
    } else if (ogConfig.description.length > 155) {
      issues.push({
        type: 'warning',
        message: `Open Graph description is long (${ogConfig.description.length} chars). Keep description under 155 characters for complete display.`,
        source: 'metadata'
      });
    } else if (ogConfig.description.length < 40) {
      issues.push({
        type: 'warning',
        message: `Open Graph description is very short (${ogConfig.description.length} chars). Consider expanding to better explain page content.`,
        source: 'metadata'
      });
    }

    if (!ogConfig.imageUrl || ogConfig.imageUrl.trim() === '') {
      issues.push({
        type: 'warning',
        message: 'No Open Graph image URL specified. Shared links will look generic without a thumbnail illustration.',
        source: 'metadata'
      });
    } else {
      try {
        new URL(ogConfig.imageUrl);
      } catch {
        issues.push({
          type: 'error',
          message: 'Open Graph image URL is malformed.',
          source: 'metadata'
        });
      }
    }

    // Cross Checking: Disallowed sitemapped pages
    sitemapEntries.forEach((entry) => {
      const pathToCheck = entry.path;
      // Search for rules blocking this path
      const matchingBlocker = robotsRules.find((rule) => {
        if (rule.type === 'Disallow') {
          // simple start-with prefix matching logic
          let rulePath = rule.path;
          if (rulePath === '/') return true; // blocks everything
          if (rulePath.endsWith('/')) {
            return pathToCheck.startsWith(rulePath) || pathToCheck === rulePath.slice(0, -1);
          }
          return pathToCheck.startsWith(rulePath);
        }
        return false;
      });

      if (matchingBlocker) {
        issues.push({
          type: 'warning',
          message: `SEO Warning: Path "${pathToCheck}" is listed in the sitemap.xml but indexed crawl is blocked in robots.txt by rule (Disallow: ${matchingBlocker.path}).`,
          source: 'both',
        });
      }
    });

    return issues;
  }, [websiteUrl, sitemapEntries, robotsRules, ogConfig]);

  // Audit Scoreboard statistics
  const errorCount = useMemo(() => validationIssues.filter(i => i.type === 'error').length, [validationIssues]);
  const warningCount = useMemo(() => validationIssues.filter(i => i.type === 'warning').length, [validationIssues]);
  const passedCount = useMemo(() => {
    const totalChecks = 15;
    const issuesCount = errorCount + warningCount;
    return Math.max(3, totalChecks - issuesCount);
  }, [errorCount, warningCount]);

  const seoScore = useMemo(() => {
    if (validationIssues.length === 0) return 100;
    const calculated = 100 - (errorCount * 15) - (warningCount * 5);
    return Math.max(15, calculated);
  }, [errorCount, warningCount, validationIssues]);

  const handleAddAllPseoToSitemap = () => {
    const today = new Date().toISOString().split('T')[0];
    const newSitemaps = [...sitemapEntries];
    let addedCount = 0;
    
    generatedUrls.forEach(item => {
      // Create relative path from the URL
      let relativePath = '';
      try {
        const urlObj = new URL(item.url);
        relativePath = urlObj.pathname;
      } catch {
        // Fallback standard path constructor
        relativePath = `/${seoPageBase}/${item.url.split('/').pop()}`;
      }
      
      // Check if it already exists in sitemap
      if (!newSitemaps.some(e => e.path === relativePath)) {
        newSitemaps.push({
          id: `pseo-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          path: relativePath,
          lastmod: today,
          changefreq: 'weekly',
          priority: 0.7
        });
        addedCount++;
      }
    });
    
    if (addedCount > 0) {
      setSitemapEntries(newSitemaps);
      setImportStatus({
        type: 'success',
        message: `Successfully added ${addedCount} new programmatic landing pages to sitemap!`
      });
    } else {
      setImportStatus({
        type: 'success',
        message: 'All generated landing pages are already present in sitemap.'
      });
    }
    setTimeout(() => setImportStatus(null), 4000);
  };

  // Handle sitemap entry action triggers
  const addSitemapEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSitemapPath) return;

    // Standardize path
    let path = newSitemapPath.trim();
    if (!path.startsWith('/')) {
      path = '/' + path;
    }

    const today = new Date().toISOString().split('T')[0];
    const newEntry: SitemapEntry = {
      id: Date.now().toString(),
      path,
      lastmod: today,
      changefreq: newSitemapChangeFreq,
      priority: Number(newSitemapPriority),
    };

    setSitemapEntries([...sitemapEntries, newEntry]);
    setNewSitemapPath('');
    setNewSitemapPriority(0.8);
    setNewSitemapChangeFreq('weekly');
  };

  const deleteSitemapEntry = (id: string) => {
    setSitemapEntries(sitemapEntries.filter((entry) => entry.id !== id));
  };

  const updateSitemapField = (id: string, field: keyof SitemapEntry, value: any) => {
    setSitemapEntries(
      sitemapEntries.map((e) => {
        if (e.id === id) {
          return { ...e, [field]: value };
        }
        return e;
      })
    );
  };

  // Preset Applicator
  const applySitemapPreset = (preset: 'saas' | 'ecommerce' | 'minimal') => {
    const today = new Date().toISOString().split('T')[0];
    if (preset === 'saas') {
      setSitemapEntries([
        { id: '1', path: '/', lastmod: today, changefreq: 'daily', priority: 1.0 },
        { id: '2', path: '/features', lastmod: today, changefreq: 'weekly', priority: 0.8 },
        { id: '3', path: '/pricing', lastmod: today, changefreq: 'monthly', priority: 0.9 },
        { id: '4', path: '/blog', lastmod: today, changefreq: 'daily', priority: 0.8 },
        { id: '5', path: '/about', lastmod: today, changefreq: 'monthly', priority: 0.6 },
        { id: '6', path: '/careers', lastmod: today, changefreq: 'monthly', priority: 0.5 },
        { id: '7', path: '/contact', lastmod: today, changefreq: 'yearly', priority: 0.5 },
      ]);
    } else if (preset === 'ecommerce') {
      setSitemapEntries([
        { id: '1', path: '/', lastmod: today, changefreq: 'always', priority: 1.0 },
        { id: '2', path: '/products', lastmod: today, changefreq: 'daily', priority: 0.9 },
        { id: '3', path: '/categories', lastmod: today, changefreq: 'daily', priority: 0.8 },
        { id: '4', path: '/offers', lastmod: today, changefreq: 'hourly', priority: 0.9 },
        { id: '5', path: '/faq', lastmod: today, changefreq: 'monthly', priority: 0.5 },
        { id: '6', path: '/reviews', lastmod: today, changefreq: 'weekly', priority: 0.7 },
      ]);
    } else {
      setSitemapEntries([
        { id: '1', path: '/', lastmod: today, changefreq: 'weekly', priority: 1.0 },
      ]);
    }
  };

  // Robots entry action triggers
  const addRobotsRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRobotsPath) return;

    let path = newRobotsPath.trim();
    if (!path.startsWith('/') && path !== '*') {
      path = '/' + path;
    }

    const newRule: RobotsRule = {
      id: Date.now().toString(),
      userAgent: newRobotsUserAgent.trim() || '*',
      type: newRobotsType,
      path,
    };

    setRobotsRules([...robotsRules, newRule]);
    setNewRobotsPath('');
  };

  const deleteRobotsRule = (id: string) => {
    setRobotsRules(robotsRules.filter((r) => r.id !== id));
  };

  const applyRobotsPreset = (preset: 'seo-optimized' | 'block-all' | 'unrestricted') => {
    if (preset === 'seo-optimized') {
      setRobotsRules([
        { id: 'r1', userAgent: '*', type: 'Disallow', path: '/admin' },
        { id: 'r2', userAgent: '*', type: 'Disallow', path: '/api/' },
        { id: 'r3', userAgent: '*', type: 'Disallow', path: '/tmp/' },
        { id: 'r4', userAgent: 'Googlebot', type: 'Allow', path: '/api/public' },
        { id: 'r5', userAgent: 'BadBot', type: 'Disallow', path: '/' },
      ]);
    } else if (preset === 'block-all') {
      setRobotsRules([
        { id: 'r1', userAgent: '*', type: 'Disallow', path: '/' },
      ]);
    } else {
      setRobotsRules([
        { id: 'r1', userAgent: '*', type: 'Allow', path: '/' },
      ]);
    }
  };

  // Clipboard Copier
  const copyToClipboard = () => {
    const textToCopy = 
      activeTab === 'sitemap' 
        ? generatedXml 
        : activeTab === 'robots' 
          ? generatedRobotsTxt 
          : activeTab === 'htaccess'
            ? generatedHtaccess
            : activeTab === 'metadata'
              ? generatedOgHtml
              : activeTab === 'guide'
                ? generatedUserGuideMd
                : activeTab === 'modify-studio'
                  ? generatedAttachmentsJson
                  : generatorFiles[activeGeneratorFile] || '';
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Local File Downloader
  const downloadFile = () => {
    const text = 
      activeTab === 'sitemap' 
        ? generatedXml 
        : activeTab === 'robots' 
          ? generatedRobotsTxt 
          : activeTab === 'htaccess'
            ? generatedHtaccess
            : activeTab === 'metadata'
              ? generatedOgHtml
              : activeTab === 'guide'
                ? generatedUserGuideMd
                : activeTab === 'modify-studio'
                  ? generatedAttachmentsJson
                  : generatorFiles[activeGeneratorFile] || '';
    const filename = 
      activeTab === 'sitemap' 
        ? 'sitemap.xml' 
        : activeTab === 'robots' 
          ? 'robots.txt' 
          : activeTab === 'htaccess'
            ? '.htaccess'
            : activeTab === 'metadata'
              ? 'meta-tags.html'
              : activeTab === 'guide'
                ? 'GUIDE.md'
                : activeTab === 'modify-studio'
                  ? 'attachments-manifest.json'
                  : activeGeneratorFile;
    const mimeType = 
      activeTab === 'sitemap' 
        ? 'application/xml' 
        : activeTab === 'robots' 
          ? 'text/plain' 
          : activeTab === 'htaccess'
            ? 'text/plain'
            : activeTab === 'metadata'
              ? 'text/html'
              : activeTab === 'guide'
                ? 'text/markdown'
                : activeTab === 'modify-studio'
                  ? 'application/json'
                  : activeGeneratorFile.endsWith('.xml')
                ? 'application/xml'
                : activeGeneratorFile.endsWith('.html')
                  ? 'text/html'
                  : activeGeneratorFile.endsWith('.json')
                    ? 'application/json'
                    : 'text/plain';

    const blob = new Blob([text], { type: mimeType });
    const element = document.createElement('a');
    element.href = URL.createObjectURL(blob);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Project Folder Generator helpers (ZIP & dynamic file compiler)
  const convertExtension = (fileName: string, targetExt: string) => {
    const baseName = fileName.split(".")[0] || 'file';
    return `${baseName}.${targetExt}`;
  };

  const wrapAsHTML = (content: string) => `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Auto Converted TFS Workspace File</title>
  </head>
  <body>
    <h3>Auto Converted Workspace Layout</h3>
    <pre>${content}</pre>
  </body>
</html>`.trim();

  const handleGeneratorUpload = (e: React.ChangeEvent<HTMLInputElement>, fileKey: string, expectedExt: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      let content = reader.result as string;
      let filename = file.name;
      const ext = filename.split(".").pop()?.toLowerCase();

      // Extension mismatch auto-convert
      if (ext !== expectedExt) {
        if (expectedExt === "html") {
          content = wrapAsHTML(content);
          filename = convertExtension(filename, "html");
        } else {
          filename = convertExtension(filename, expectedExt);
        }
      }

      setGeneratorFiles(prev => ({ ...prev, [fileKey]: content }));
      setActiveGeneratorFile(fileKey);
    };
    reader.readAsText(file);
  };

  const [newFilePath, setNewFilePath] = useState<string>('');

  const handleAddNewFile = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPath = newFilePath.trim().replace(/^\/+/g, '').replace(/\/+$/g, '');
    if (!cleanPath) return;

    if (generatorFiles[cleanPath] !== undefined) {
      setImportStatus({
        type: 'error',
        message: `File or folder path "${cleanPath}" already exists in workspace!`
      });
      setTimeout(() => setImportStatus(null), 4000);
      return;
    }

    setGeneratorFiles(prev => ({
      ...prev,
      [cleanPath]: `// Custom workspace file: ${cleanPath}\n// Generated via TFS Bangladesh Suite`
    }));
    setActiveGeneratorFile(cleanPath);
    setNewFilePath('');
    
    setImportStatus({
      type: 'success',
      message: `File/Subfolder "${cleanPath}" successfully added to workspace!`
    });
    setTimeout(() => setImportStatus(null), 4000);
  };

  const handleDeleteGeneratorFile = (fileKey: string) => {
    if (['package.json', 'index.html', '.htaccess', 'robots.txt', 'sitemap.xml'].includes(fileKey)) {
      setImportStatus({
        type: 'error',
        message: `System configuration file "${fileKey}" is required and cannot be deleted.`
      });
      setTimeout(() => setImportStatus(null), 4000);
      return;
    }
    setGeneratorFiles(prev => {
      const copy = { ...prev };
      delete copy[fileKey];
      return copy;
    });
    if (activeGeneratorFile === fileKey) {
      setActiveGeneratorFile('index.html');
    }
    setImportStatus({
      type: 'success',
      message: `Successfully deleted "${fileKey}" from workspace.`
    });
    setTimeout(() => setImportStatus(null), 4000);
  };

  // Attachment Manager State & Helpers
  const [isDragOverAttachment, setIsDragOverAttachment] = useState<boolean>(false);

  const addAttachedFile = (file: File) => {
    const reader = new FileReader();
    const textExtensions = ['.txt', '.json', '.xml', '.js', '.jsx', '.ts', '.tsx', '.html', '.css', '.md', '.yaml', '.yml', '.htaccess', '.csv', '.svg'];
    const lowerName = file.name.toLowerCase();
    const isText = textExtensions.some(ext => lowerName.endsWith(ext)) || file.type.startsWith('text/');
    const isBinary = !isText;

    if (isBinary) {
      reader.readAsDataURL(file);
    } else {
      reader.readAsText(file);
    }

    reader.onload = (evt) => {
      if (evt.target?.result) {
        const fileContent = evt.target.result as string;
        const newAttachment: AttachedFile = {
          id: Math.random().toString(36).substring(2, 9),
          name: file.name,
          type: file.type || 'application/octet-stream',
          size: file.size,
          content: fileContent,
          isBinary: isBinary
        };
        setAttachedFiles(prev => {
          const filtered = prev.filter(f => f.name !== file.name);
          return [...filtered, newAttachment];
        });
      }
    };
  };

  const handleAttachmentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      Array.from(e.target.files).forEach(file => {
        addAttachedFile(file as File);
      });
    }
  };

  const handleAttachmentDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOverAttachment(false);
    if (e.dataTransfer.files) {
      Array.from(e.dataTransfer.files).forEach(file => {
        addAttachedFile(file as File);
      });
    }
  };

  const deleteAttachment = (id: string) => {
    setAttachedFiles(prev => prev.filter(f => f.id !== id));
  };

  const renameAttachment = (id: string, newName: string) => {
    if (!newName.trim()) return;
    setAttachedFiles(prev => prev.map(f => f.id === id ? { ...f, name: newName.trim() } : f));
  };

  const downloadSingleAttachment = (file: AttachedFile) => {
    let blob: Blob;
    if (file.isBinary) {
      const base64Data = file.content.includes(',') ? file.content.split(',')[1] : file.content;
      const sliceSize = 1024;
      const byteCharacters = atob(base64Data);
      const bytesLength = byteCharacters.length;
      const slicesCount = Math.ceil(bytesLength / sliceSize);
      const byteArrays = new Array(slicesCount);

      for (let sliceIndex = 0; sliceIndex < slicesCount; ++sliceIndex) {
        const begin = sliceIndex * sliceSize;
        const end = Math.min(begin + sliceSize, bytesLength);
        const bytes = new Array(end - begin);
        for (let offset = begin, i = 0; offset < end; ++i, ++offset) {
          bytes[i] = byteCharacters.charCodeAt(offset);
        }
        byteArrays[sliceIndex] = new Uint8Array(bytes);
      }
      blob = new Blob(byteArrays, { type: file.type });
    } else {
      blob = new Blob([file.content], { type: file.type || 'text/plain' });
    }
    saveAs(blob, file.name);
  };

  const generateFolderZip = async () => {
    try {
      const zip = new JSZip();
      
      // Inject dynamically compiled live configs directly into the download package
      const mergedFiles = {
        ...generatorFiles,
        'robots.txt': generatedRobotsTxt,
        '.htaccess': generatedHtaccess,
        'sitemap.xml': generatedXml
      };

      Object.keys(mergedFiles).forEach((key) => {
        zip.file(key, mergedFiles[key] || "");
      });

      // Inject user file attachments from Modify Studio
      attachedFiles.forEach((file) => {
        if (file.isBinary) {
          // Strip data url prefix if present (e.g. "data:image/png;base64,...")
          const base64Data = file.content.includes(',') ? file.content.split(',')[1] : file.content;
          zip.file(file.name, base64Data, { base64: true });
        } else {
          zip.file(file.name, file.content);
        }
      });

      const zipBlob = await zip.generateAsync({ type: "blob" });
      saveAs(zipBlob, "project-folder-tfsbd.zip");
    } catch (err) {
      console.error("Failed to generate zip", err);
    }
  };

  const applyPresetConfig = (preset: 'saas' | 'ecommerce' | 'spa') => {
    const formattedDomain = generatorDomain.trim().endsWith('/') ? generatorDomain.trim().slice(0, -1) : generatorDomain.trim();
    const cleanPath = generatorCpanelPath.trim().replace(/^\/+/g, '').replace(/\/+$/g, '');

    if (preset === 'saas') {
      setGeneratorFiles({
        'app.js': `// TFS Bangladesh - Main Backend Engine (SaaS Dashboard Configuration)\nconsole.log("SaaS premium analytics engine running...");`,
        'package.json': `{
  "name": "saas-analytics-workspace",
  "version": "1.0.0",
  "description": "Premium SaaS Analytics dashboard tools optimized for cPanel deployment",
  "main": "app.js",
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "recharts": "^2.10.3",
    "lucide-react": "^0.300.0"
  },
  "license": "Apache-2.0"
}`,
        'index.html': `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>SaaS Analytics Premium Dashboard - TFS BD</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`,
        'renderer.js': `// Renderer engine module for SaaS dashboard\nconsole.log("Renderer is running properly with high resolution settings.");`,
        '.htaccess': `# cPanel Apache Settings for SaaS routing /${cleanPath}
RewriteEngine On
RewriteBase /${cleanPath}/
RewriteRule ^index\\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /${cleanPath}/index.html [L]`,
        'robots.txt': `User-agent: *\nDisallow: /admin\nAllow: /\nSitemap: ${formattedDomain}/${cleanPath}/sitemap.xml`,
        'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${formattedDomain}/${cleanPath}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${formattedDomain}/${cleanPath}/dashboard</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`,
      });
      setActiveGeneratorFile('package.json');
    } else if (preset === 'ecommerce') {
      setGeneratorFiles({
        'app.js': `// TFS Bangladesh - E-commerce Payment gateway integration\nconsole.log("E-commerce cart booster initiated...");`,
        'package.json': `{
  "name": "ecommerce-portal-workspace",
  "version": "1.1.0",
  "description": "E-commerce transactional dashboard with fast checkout components",
  "main": "app.js",
  "dependencies": {
    "react": "^18.2.0",
    "stripe": "^14.5.0",
    "lucide-react": "^0.300.0"
  }
}`,
        'index.html': `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>E-commerce Catalog Shop Workspace - TFS Bangladesh</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`,
        'renderer.js': `// E-commerce interface web renderer\nconsole.log("Payment validation protocols secure.");`,
        '.htaccess': `# cPanel Apache Settings for products routing\nRewriteEngine On\nRewriteBase /${cleanPath}/\nRewriteRule ^index\\.html$ - [L]\nRewriteCond %{REQUEST_FILENAME} !-f\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteRule . /${cleanPath}/index.html [L]`,
        'robots.txt': `User-agent: *\nDisallow: /checkout/pay\nDisallow: /account/private\nSitemap: ${formattedDomain}/${cleanPath}/sitemap.xml`,
        'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${formattedDomain}/${cleanPath}/</loc>
    <changefreq>always</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`,
      });
      setActiveGeneratorFile('package.json');
    } else {
      setGeneratorFiles({
        'app.js': `// Basic Single Page Application bootstrap engine\nconsole.log("SPA state machinery loaded.");`,
        'package.json': `{
  "name": "single-page-app-workspace",
  "version": "1.0.0",
  "description": "Responsive clean Single Page App canvas",
  "main": "app.js",
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}`,
        'index.html': `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>TFS Bangladesh - Clean SPA Workspace</title>
  </head>
  <body>
    <div id="root">--- Loading App ---</div>
  </body>
</html>`,
        'renderer.js': `// SPA fast rendering logic\nconsole.log("SPA active viewport prepared.");`,
        '.htaccess': `# cPanel Apache Settings for clean HTML5 history subroute fallback redirection\nRewriteEngine On\nRewriteBase /${cleanPath}/\nRewriteRule ^index\\.html$ - [L]\nRewriteCond %{REQUEST_FILENAME} !-f\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteRule . /${cleanPath}/index.html [L]`,
        'robots.txt': `User-agent: *\nAllow: /\nSitemap: ${formattedDomain}/${cleanPath}/sitemap.xml`,
        'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${formattedDomain}/${cleanPath}/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`,
      });
      setActiveGeneratorFile('package.json');
    }
  };

  // HTML Meta Parser & Value Autofiller
  const parseHtmlAndAutoFill = (htmlText: string, fileName?: string) => {
    try {
      if (fileName) {
        setUploadedFileName(fileName);
      }
      setUploadedHtmlContent(htmlText);

      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlText, 'text/html');

      // Extract metadata values
      const title = doc.querySelector('title')?.textContent || '';
      const description = doc.querySelector('meta[name="description"]')?.getAttribute('content') || 
                          doc.querySelector('meta[property="og:description"]')?.getAttribute('content') || '';
      const keywords = doc.querySelector('meta[name="keywords"]')?.getAttribute('content') || '';
      const siteName = doc.querySelector('meta[property="og:site_name"]')?.getAttribute('content') || '';
      const imageUrl = doc.querySelector('meta[property="og:image"]')?.getAttribute('content') || '';
      const url = doc.querySelector('meta[property="og:url"]')?.getAttribute('content') || '';

      const twitterCard = doc.querySelector('meta[name="twitter:card"]')?.getAttribute('content') || 'summary_large_image';
      const twitterSite = doc.querySelector('meta[name="twitter:site"]')?.getAttribute('content') || '';
      const twitterCreator = doc.querySelector('meta[name="twitter:creator"]')?.getAttribute('content') || '';

      // Auto populate config
      const parsedConfig = {
        title: title || ogConfig.title,
        description: description || ogConfig.description,
        keywords: keywords || ogConfig.keywords,
        siteName: siteName || ogConfig.siteName,
        imageUrl: imageUrl || ogConfig.imageUrl,
        url: url || ogConfig.url,
        type: (doc.querySelector('meta[property="og:type"]')?.getAttribute('content') as any) || ogConfig.type,
        imageAlt: doc.querySelector('meta[property="og:image:alt"]')?.getAttribute('content') || ogConfig.imageAlt,
        twitterCard: twitterCard as any,
        twitterSite: twitterSite || ogConfig.twitterSite,
        twitterCreator: twitterCreator || ogConfig.twitterCreator
      };

      setOgConfig(parsedConfig);

      // If URL has a domain/authority, update update the base URL
      if (url && url.startsWith('http')) {
        try {
          const parsedUrl = new URL(url);
          const domain = parsedUrl.origin;
          setWebsiteUrl(domain);
        } catch (_) {}
      }

      setHtmlNotification({
        type: 'success',
        message: `Parsed HTML successfully! Extracted standard title, description, keywords, Open Graph, and Twitter metadata.`
      });
      setTimeout(() => setHtmlNotification(null), 6000);
    } catch (err) {
      setHtmlNotification({
        type: 'error',
        message: `Failed to parse HTML format automatically: ${err instanceof Error ? err.message : String(err)}`
      });
      setTimeout(() => setHtmlNotification(null), 5000);
    }
  };

  // Compile full meta variables and write directly into uploaded index.html
  const compileAndDownloadInjectedHtml = () => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(uploadedHtmlContent, 'text/html');

      // 1. Title Element integration
      let titleEl = doc.querySelector('title');
      if (ogConfig.title) {
        if (!titleEl) {
          titleEl = doc.createElement('title');
          doc.head.appendChild(titleEl);
        }
        titleEl.textContent = ogConfig.title;
      }

      // Helper to strip previous instances of specific tags
      const removeMeta = (selector: string) => {
        doc.querySelectorAll(selector).forEach(el => el.remove());
      };

      // Wipe existing tags to avoid stack duplications
      removeMeta('meta[name="description"]');
      removeMeta('meta[name="keywords"]');
      removeMeta('meta[property^="og:"]');
      removeMeta('meta[name^="twitter:"]');
      removeMeta('script[type="application/ld+json"]');

      const appendMetaName = (name: string, content: string) => {
        if (!content) return;
        const meta = doc.createElement('meta');
        meta.setAttribute('name', name);
        meta.setAttribute('content', content);
        doc.head.appendChild(meta);
      };

      const appendMetaProperty = (property: string, content: string) => {
        if (!content) return;
        const meta = doc.createElement('meta');
        meta.setAttribute('property', property);
        meta.setAttribute('content', content);
        doc.head.appendChild(meta);
      };

      // Injected attributes
      appendMetaName('description', ogConfig.description);
      if (ogConfig.keywords) {
        appendMetaName('keywords', ogConfig.keywords);
      }

      appendMetaProperty('og:type', ogConfig.type);
      appendMetaProperty('og:title', ogConfig.title);
      appendMetaProperty('og:description', ogConfig.description);

      const formattedBaseUrl = websiteUrl.endsWith('/') ? websiteUrl.slice(0, -1) : websiteUrl;
      let pageUrl = ogConfig.url;
      if (!pageUrl.startsWith('http')) {
        pageUrl = `${formattedBaseUrl}${pageUrl.startsWith('/') ? '' : '/'}${pageUrl}`;
      }
      appendMetaProperty('og:url', pageUrl);
      appendMetaProperty('og:site_name', ogConfig.siteName);

      if (ogConfig.imageUrl) {
        appendMetaProperty('og:image', ogConfig.imageUrl);
      }
      if (ogConfig.imageAlt) {
        appendMetaProperty('og:image:alt', ogConfig.imageAlt);
      }

      appendMetaName('twitter:card', ogConfig.twitterCard);
      if (ogConfig.twitterSite) {
        appendMetaName('twitter:site', ogConfig.twitterSite);
      }
      if (ogConfig.twitterCreator) {
        appendMetaName('twitter:creator', ogConfig.twitterCreator);
      }
      appendMetaName('twitter:title', ogConfig.title);
      appendMetaName('twitter:description', ogConfig.description);
      if (ogConfig.imageUrl) {
        appendMetaName('twitter:image', ogConfig.imageUrl);
      }

      // Associate Sitemap links inside HTML header
      appendMetaName('sitemap', `${formattedBaseUrl}/sitemap.xml`);

      // Inject JSON-LD structured schema script if any
      if (generatedJsonLd) {
        const scriptEl = doc.createElement('script');
        scriptEl.setAttribute('type', 'application/ld+json');
        scriptEl.textContent = generatedJsonLd;
        doc.head.appendChild(scriptEl);
      }

      const serializer = new XMLSerializer();
      let outputHtml = serializer.serializeToString(doc);

      // standard browser cleanups
      if (!outputHtml.startsWith('<!DOCTYPE html>') && !outputHtml.startsWith('<!doctype html>')) {
        outputHtml = '<!DOCTYPE html>\n' + outputHtml;
      }
      outputHtml = outputHtml.replace(/ xmlns="http:\/\/www.w3.org\/1999\/xhtml"/g, '');

      // Trigger download
      const blob = new Blob([outputHtml], { type: 'text/html' });
      const element = document.createElement('a');
      element.href = URL.createObjectURL(blob);
      element.download = uploadedFileName || 'index.html';
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      setHtmlNotification({
        type: 'success',
        message: `Successfully Compiled SEO & Schema variables! Generated, injected and downloaded custom file "${uploadedFileName || 'index.html'}" successfully.`
      });
      setTimeout(() => setHtmlNotification(null), 6000);
    } catch (err) {
      setHtmlNotification({
        type: 'error',
        message: `Compilation failure: ${err instanceof Error ? err.message : String(err)}`
      });
      setTimeout(() => setHtmlNotification(null), 5000);
    }
  };

  // Dynamic Custom Highlighting Component render
  const renderHighlightedCode = () => {
    if (activeTab === 'sitemap') {
      const parts = generatedXml.split(/(<\/?[a-zA-Z0-9:]+(?:\s+[a-zA-Z0-9:]+="[^"]*")*\s*\/?>)/);
      return (
        <code className="font-mono text-[13px] leading-relaxed block whitespace-pre text-slate-100">
          {parts.map((part, idx) => {
            if (part.startsWith('<')) {
              const isClosing = part.startsWith('</') || part.endsWith('/>');
              let tagName = '';
              const match = part.match(/<\/?([a-zA-Z0-9:]+)/);
              if (match) tagName = match[1];

              if (part.startsWith('<?xml')) {
                return (
                  <span key={idx} className="text-gray-400">
                    {part}
                  </span>
                );
              }

              return (
                <span key={idx} className="text-emerald-400">
                  {'<'}
                  {part.startsWith('</') && '/'}
                  <span className="text-sky-300 font-medium">{tagName}</span>
                  {part.includes('xmlns') && (
                    <span className="text-purple-300">
                      {part.substring(
                        part.indexOf(' '),
                        part.endsWith('/>') ? part.length - 2 : part.length - 1
                      )}
                    </span>
                  )}
                  {part.endsWith('/>') && '/'}
                  {'>'}
                </span>
              );
            }
            return (
              <span key={idx} className="text-amber-100 font-light">
                {part}
              </span>
            );
          })}
        </code>
      );
    } else if (activeTab === 'robots') {
      const lines = generatedRobotsTxt.split('\n');
      return (
        <code className="font-mono text-[13px] leading-relaxed block whitespace-pre text-slate-100">
          {lines.map((line, idx) => {
            if (line.trim().startsWith('#')) {
              return (
                <div key={idx} className="text-emerald-500/80 italic font-sans py-0.5">
                  {line}
                </div>
              );
            }
            const colonIdx = line.indexOf(':');
            if (colonIdx > -1) {
              const directive = line.slice(0, colonIdx);
              const val = line.slice(colonIdx);
              let labelStyle = 'text-indigo-300';

              const normalDirective = directive.toLowerCase().trim();
              if (normalDirective === 'user-agent') {
                labelStyle = 'text-cyan-300 font-semibold';
              } else if (normalDirective === 'disallow') {
                labelStyle = 'text-rose-400';
              } else if (normalDirective === 'allow') {
                labelStyle = 'text-emerald-400';
              } else if (normalDirective === 'sitemap') {
                labelStyle = 'text-amber-400 font-medium';
              }

              return (
                <div key={idx} className="py-0.5">
                  <span className={`${labelStyle}`}>{directive}</span>
                  <span className="text-slate-200">{val}</span>
                </div>
              );
            }
            return <div key={idx} className="text-slate-300 h-4">{line}</div>;
          })}
        </code>
      );
    } else if (activeTab === 'htaccess') {
      const lines = generatedHtaccess.split('\n');
      return (
        <code className="font-mono text-[13px] leading-relaxed block whitespace-pre text-slate-100">
          {lines.map((line, idx) => {
            if (line.trim().startsWith('#')) {
              return (
                <div key={idx} className="text-emerald-500/80 italic font-sans py-0.5">
                  {line}
                </div>
              );
            }
            if (line.trim().startsWith('RewriteEngine') || line.trim().startsWith('RewriteCond') || line.trim().startsWith('RewriteRule') || line.trim().startsWith('RewriteBase')) {
              const words = line.trim().split(/\s+/);
              const directive = words[0];
              const rest = line.trim().substring(directive.length);
              return (
                <div key={idx} className="py-0.5">
                  <span className="text-rose-400 font-semibold">{directive}</span>
                  <span className="text-slate-200">{rest}</span>
                </div>
              );
            }
            if (line.trim().startsWith('<IfModule') || line.trim().startsWith('</IfModule>')) {
              return (
                <div key={idx} className="text-orange-400 py-0.5">
                  {line}
                </div>
              );
            }
            if (line.trim().startsWith('Header') || line.trim().startsWith('Expires') || line.trim().startsWith('AddOutputFilterByType')) {
              const words = line.trim().split(/\s+/);
              const cmd = words[0];
              const rest = line.trim().substring(cmd.length);
              return (
                <div key={idx} className="py-0.5">
                  <span className="text-indigo-300 font-medium">{cmd}</span>
                  <span className="text-slate-200">{rest}</span>
                </div>
              );
            }
            return <div key={idx} className="text-slate-300 min-h-[1rem]">{line}</div>;
          })}
        </code>
      );
    } else if (activeTab === 'metadata') {
      // metadata HTML tag highlights
      const lines = generatedOgHtml.split('\n');
      return (
        <code className="font-mono text-[13px] leading-relaxed block whitespace-pre text-slate-100">
          {lines.map((line, idx) => {
            if (line.trim().startsWith('<!--')) {
              return (
                <div key={idx} className="text-slate-400 italic font-sans py-1">
                  {line}
                </div>
              );
            }
            if (line.startsWith('<meta')) {
              const match = line.match(/<meta\s+([^>]+)\/?>/);
              if (match) {
                const attrs = match[1];
                // Try and split by space but keep quoted strings intact
                const attrParts = attrs.match(/[a-zA-Z:-]+="[^"]*"/g) || [];
                return (
                  <div key={idx} className="py-0.5 whitespace-pre-wrap break-all leading-normal">
                    <span className="text-orange-300">{"<"}meta</span>
                    {attrParts.map((attr, aIdx) => {
                      const eqIdx = attr.indexOf('=');
                      const key = attr.slice(0, eqIdx);
                      const val = attr.slice(eqIdx);
                      return (
                        <span key={aIdx}>
                          {" "}<span className="text-purple-300 font-medium">{key}</span><span className="text-emerald-300">{val}</span>
                        </span>
                      );
                    })}
                    <span className="text-orange-300">{" />"}</span>
                  </div>
                );
              }
            }
            return <div key={idx} className="text-slate-300 h-4">{line}</div>;
          })}
        </code>
      );
    } else if (activeTab === 'guide') {
      const lines = generatedUserGuideMd.split('\n');
      return (
        <code className="font-mono text-[13px] leading-relaxed block whitespace-pre text-slate-100">
          {lines.map((line, idx) => {
            const trimmed = line.trim();
            if (trimmed.startsWith('#')) {
              return (
                <div key={idx} className="text-amber-400 font-bold font-sans text-sm border-b border-slate-800 pb-1 mt-3 mb-1 whitespace-pre-wrap">
                  {line}
                </div>
              );
            }
            if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
              return (
                <div key={idx} className="text-emerald-400 py-0.5 pl-3 whitespace-pre-wrap">
                  <span className="text-sky-300 font-bold mr-1.5">•</span>
                  {line.substring(line.indexOf(trimmed[0]) + 1)}
                </div>
              );
            }
            if (trimmed.match(/^\d+\./)) {
              return (
                <div key={idx} className="text-indigo-300 font-bold py-1 whitespace-pre-wrap">
                  {line}
                </div>
              );
            }
            return (
              <div key={idx} className="text-slate-300 py-0.5 whitespace-pre-wrap font-sans leading-relaxed">
                {line || ' '}
              </div>
            );
          })}
        </code>
      );
    } else if (activeTab === 'pseo') {
      const formattedJson = JSON.stringify(generatedUrls, null, 2);
      const lines = formattedJson.split('\n');
      return (
        <code className="font-mono text-[13px] leading-relaxed block whitespace-pre text-slate-100">
          {lines.map((line, idx) => {
            if (line.includes('"url"') || line.includes('"title"') || line.includes('"term"') || line.includes('"location"')) {
              const parts = line.split(':');
              return (
                <div key={idx} className="py-0.5">
                  <span className="text-purple-300 font-medium">{parts[0]}</span>:
                  <span className="text-emerald-300">{parts.slice(1).join(':')}</span>
                </div>
              );
            }
            return (
              <div key={idx} className="py-0.5 text-slate-400">
                {line}
              </div>
            );
          })}
        </code>
      );
    } else if (activeTab === 'modify-studio') {
      const lines = generatedAttachmentsJson.split('\n');
      return (
        <code className="font-mono text-[13px] leading-relaxed block whitespace-pre text-slate-100 animate-fade-in">
          {lines.map((line, idx) => {
            if (line.includes('"name"') || line.includes('"type"') || line.includes('"size"') || line.includes('"isBinary"')) {
              const parts = line.split(':');
              return (
                <div key={idx} className="py-0.5">
                  <span className="text-purple-300 font-bold">{parts[0]}</span>:
                  <span className="text-amber-100 font-light">{parts.slice(1).join(':')}</span>
                </div>
              );
            }
            return (
              <div key={idx} className="py-0.5 text-slate-400">
                {line}
              </div>
            );
          })}
        </code>
      );
    } else {
      // activeTab === 'generator'
      const codeText = generatorFiles[activeGeneratorFile] || '';
      const lines = codeText.split('\n');
      return (
        <code className="font-mono text-[13px] leading-relaxed block whitespace-pre text-slate-100">
          {lines.map((line, idx) => {
            const trimmed = line.trim();
            if (trimmed.startsWith('//') || trimmed.startsWith('#') || trimmed.startsWith('<!--') || trimmed.startsWith('/*')) {
              return (
                <div key={idx} className="text-emerald-500/80 italic font-sans py-0.5">
                  {line}
                </div>
              );
            }
            if (activeGeneratorFile.endsWith('.json') || activeGeneratorFile.endsWith('.js')) {
              if (line.includes(':') && !line.includes('//')) {
                const parts = line.split(':');
                return (
                  <div key={idx} className="py-0.5 text-slate-350">
                    <span className="text-sky-350 font-medium">{parts[0]}</span>:
                    <span className="text-amber-100">{parts.slice(1).join(':')}</span>
                  </div>
                );
              }
            }
            return (
              <div key={idx} className="py-0.5 text-slate-200">
                {line || ' '}
              </div>
            );
          })}
        </code>
      );
    }
  };

  return (
    <div id="app-root" className="min-h-screen bg-gradient-to-br from-[#1f3595] to-[#1e59cf] text-slate-800 font-sans p-4 sm:p-6 lg:p-8 flex flex-col justify-between">
      
      {/* 1. Header Navigation */}
      <header className={`${containerWidthClass} w-full mx-auto mb-6 bg-white rounded-2xl border border-slate-200 ${cardPaddingClass} shadow-sm transition-all duration-300`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-sky-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
                SEO Tools
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                ● Configured for Cloud Run
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-sans text-slate-900 tracking-tight flex items-center gap-2.5">
              <FileCode2 className="text-sky-500 w-8 h-8" />
              {TRANSLATIONS[uiLang].title}
            </h1>
            <p className="text-slate-500 mt-1 max-w-2xl text-sm leading-relaxed">
              {TRANSLATIONS[uiLang].subtitle}
            </p>
          </div>

          {/* Config URL Base Selector, JSON Backup & Language Switcher utilities */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
            {/* Target Website Domain selector */}
            <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4 flex-1">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-sky-50 rounded-lg text-sky-600">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    {TRANSLATIONS[uiLang].targetWebsiteDomain}
                  </label>
                  <select
                    id="url-base-selector"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    className="block bg-transparent border-none text-slate-800 focus:outline-none text-sm font-semibold pr-2 select-clean"
                  >
                    {domainsList.map((domain, index) => (
                      <option key={index} value={domain}>
                        {domain}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Add New Custom Domain Inline Form */}
              <form onSubmit={handleAddNewDomain} className="border-t sm:border-t-0 sm:border-l border-slate-150 pt-2.5 sm:pt-0 sm:pl-4 flex items-center gap-1.5 flex-1 select-all">
                <input
                  id="input-add-custom-domain"
                  type="text"
                  placeholder={TRANSLATIONS[uiLang].addNewCustomDomain}
                  value={customDomainInput}
                  onChange={(e) => {
                    setCustomDomainInput(e.target.value);
                    if (domainInputError) setDomainInputError(false);
                  }}
                  className={`w-full bg-slate-50 border rounded-lg px-2.5 py-1 text-xs focus:bg-white focus:outline-none font-mono transition-colors ${
                    domainInputError 
                      ? 'border-red-300 focus:border-red-500 bg-red-50/20 text-red-900' 
                      : 'border-slate-200 focus:border-sky-300 text-slate-800'
                  }`}
                />
                <button
                  type="submit"
                  className={`${
                    domainInputError 
                      ? 'bg-red-600 hover:bg-red-700' 
                      : 'bg-sky-600 hover:bg-sky-700'
                  } text-white rounded-lg px-3 py-1 text-xs font-semibold cursor-pointer shrink-0 transition-all`}
                >
                  {TRANSLATIONS[uiLang].addBtn}
                </button>
              </form>
            </div>

            {/* Config Sync/Backup Card */}
            <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
              <div className="text-slate-400">
                <FileJson className="w-5 h-5 text-indigo-500" />
              </div>
              <div className="flex flex-col">
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  {TRANSLATIONS[uiLang].backupTitle}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <button
                    id="btn-export-json"
                    onClick={exportToJson}
                    className="cursor-pointer text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition px-2.5 py-1 rounded-lg flex items-center gap-1"
                    title="Export sitemap & robots rules to JSON"
                  >
                    <Download className="w-3.5 h-3.5" /> {TRANSLATIONS[uiLang].exportConfig}
                  </button>
                  <label
                    id="lbl-import-json"
                    className="cursor-pointer text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition px-2.5 py-1 rounded-lg flex items-center gap-1"
                    title="Upload config.json file to restore"
                  >
                    <Upload className="w-3.5 h-3.5" /> {TRANSLATIONS[uiLang].importConfig}
                    <input
                      id="input-import-json"
                      type="file"
                      accept=".json"
                      onChange={importFromJson}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* UI Language Switcher Card */}
            <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
              <div className="text-sky-600 p-1 bg-sky-50 rounded-lg">
                <Languages className="w-5 h-5 text-sky-600" />
              </div>
              <div className="flex flex-col">
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  UI Language / ভাষা
                </div>
                <div className="flex items-center mt-1">
                  <select
                    id="language-switcher"
                    value={uiLang}
                    onChange={(e) => setUiLang(e.target.value as 'en' | 'bn')}
                    className="block bg-transparent border-none text-slate-800 focus:outline-none text-xs font-bold pr-2 cursor-pointer select-clean"
                  >
                    <option value="en">English (EN)</option>
                    <option value="bn">বাংলা (BN)</option>
                  </select>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* 2. Interactive Card Size and Layout Sizer Widget */}
      <div className={`${containerWidthClass} w-full mx-auto mb-6 bg-slate-900/60 border border-slate-700/50 backdrop-blur-md rounded-2xl p-4 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300`}>
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400 border border-indigo-500/20">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
              {uiLang === 'bn' ? 'কার্ড সাইজ ও স্ক্রিন লেআউট এডজাস্ট করুন' : 'Adjust Cards & Screen Sizing'}
            </h3>
            <p className="text-[11px] text-slate-400">
              {uiLang === 'bn' 
                ? 'আপনার প্রয়োজন অনুযায়ী কার্ডের ফন্ট, প্যাডিং এবং সম্পূর্ণ স্ক্রিনের সাইজ বাড়িয়ে কমিয়ে নিন।' 
                : 'Optimize workspace density, card widths and margins instantly for your monitor size.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Card Density Toggle */}
          <div className="flex flex-col gap-1.5 flex-1 min-w-[150px]">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
              {uiLang === 'bn' ? '১. কার্ডের ঘনত্ব ও সাইজ' : '1. Card Density / Size'}
            </span>
            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
              {(['compact', 'comfortable', 'spacious'] as const).map((density) => (
                <button
                  key={density}
                  onClick={() => setCardDensity(density)}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-semibold cursor-pointer text-center transition-all ${
                    cardDensity === density
                      ? 'bg-sky-500 text-white shadow-sm font-bold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                  }`}
                >
                  {density === 'compact' && (uiLang === 'bn' ? 'কমপ্যাক্ট' : 'Compact')}
                  {density === 'comfortable' && (uiLang === 'bn' ? 'স্বাভাবিক' : 'Normal')}
                  {density === 'spacious' && (uiLang === 'bn' ? 'প্রশস্ত' : 'Spacious')}
                </button>
              ))}
            </div>
          </div>

          {/* Container Sizing Toggle */}
          <div className="flex flex-col gap-1.5 flex-1 min-w-[150px]">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
              {uiLang === 'bn' ? '২. স্ক্রিনের মোট প্রস্থ' : '2. Screen Max Width'}
            </span>
            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
              {(['standard', 'wide', 'ultra'] as const).map((w) => (
                <button
                  key={w}
                  onClick={() => setContainerWidth(w)}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-semibold cursor-pointer text-center transition-all ${
                    containerWidth === w
                      ? 'bg-indigo-500 text-white shadow-sm font-bold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                  }`}
                >
                  {w === 'standard' && (uiLang === 'bn' ? '১২৮০px' : 'Standard')}
                  {w === 'wide' && (uiLang === 'bn' ? '১৪৪০px' : 'Wide')}
                  {w === 'ultra' && (uiLang === 'bn' ? '১৬৮০px' : 'Ultra')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Import/Export Notification Alert */}
      <AnimatePresence>
        {importStatus && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`${containerWidthClass} w-full mx-auto mb-4 p-3 rounded-xl border flex items-center justify-between gap-3 text-xs shadow-sm ${
              importStatus.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-250 text-rose-800'
            }`}
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className={`w-4 h-4 ${importStatus.type === 'success' ? 'text-emerald-500' : 'text-rose-500'}`} />
              <span className="font-semibold">{importStatus.message}</span>
            </div>
            <button
              onClick={() => setImportStatus(null)}
              className="text-[10px] font-bold underline uppercase tracking-wider opacity-75 hover:opacity-100 cursor-pointer"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Core Section */}
      <main className={`${containerWidthClass} w-full mx-auto grid grid-cols-1 lg:grid-cols-12 ${gridGapClass} items-start flex-grow transition-all duration-300`}>
        
        {/* SEO Audit Scoreboard Widget (Full-width spanning 12 cols) */}
        <div className={`lg:col-span-12 bg-white rounded-2xl border border-slate-200 ${cardPaddingClass} shadow-sm transition-all duration-300`}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Left circular gauge (3 cols) */}
            <div className="md:col-span-3 flex flex-col items-center justify-center md:border-r border-slate-100 pr-4">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r="46"
                    className="stroke-slate-100"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <motion.circle
                    cx="56"
                    cy="56"
                    r="46"
                    className={`transition-all duration-500 ${
                      seoScore >= 90
                        ? 'stroke-emerald-500'
                        : seoScore >= 60
                        ? 'stroke-amber-500'
                        : 'stroke-rose-500'
                    }`}
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 46}
                    initial={{ strokeDashoffset: 2 * Math.PI * 46 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 46 - (seoScore / 100) * 2 * Math.PI * 46 }}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-3xl font-extrabold text-slate-800 tracking-tight">{seoScore}%</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Score</span>
                </div>
              </div>
              <div className="mt-2 text-xs font-semibold text-slate-500 text-center">
                SEO Audit Health
              </div>
            </div>

            {/* Middle panel with weighted progress bar and breakdown chart (6 cols) */}
            <div className="md:col-span-6 space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">SEO Audit Scoreboard</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    seoScore >= 90
                      ? 'bg-emerald-50 text-emerald-700'
                      : seoScore >= 60
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-rose-50 text-rose-700'
                  }`}>
                    {seoScore >= 90 ? 'A+ Optimal' : seoScore >= 60 ? 'Needs Improvement' : 'Critical Issues'}
                  </span>
                </div>
                
                {/* Horizontal Weighted Progress Bar */}
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${
                      seoScore >= 90
                        ? 'bg-gradient-to-r from-emerald-400 to-emerald-500'
                        : seoScore >= 60
                        ? 'bg-gradient-to-r from-amber-400 to-amber-500'
                        : 'bg-gradient-to-r from-rose-400 to-rose-500'
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${seoScore}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>
              </div>

              {/* Breakdown Chart / Segmented visual representation */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Issues Breakdown (Errors vs. Warnings)</span>
                <div className="flex items-center gap-2">
                  
                  {/* Error block */}
                  <div className="flex-1 bg-rose-50/50 hover:bg-rose-50 border border-rose-100 rounded-xl p-3 flex items-center gap-2.5 transition">
                    <div className="p-1.5 bg-rose-100 rounded-lg text-rose-600">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-rose-700">{errorCount}</div>
                      <div className="text-[10px] font-bold text-rose-500 uppercase tracking-wider">Errors</div>
                    </div>
                  </div>

                  {/* Warning block */}
                  <div className="flex-1 bg-amber-50/30 hover:bg-amber-50 border border-amber-100 rounded-xl p-3 flex items-center gap-2.5 transition">
                    <div className="p-1.5 bg-amber-100 rounded-lg">
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-amber-700">{warningCount}</div>
                      <div className="text-[10px] font-bold text-amber-500 uppercase tracking-wider font-sans">Warnings</div>
                    </div>
                  </div>

                  {/* Passed block */}
                  <div className="flex-1 bg-emerald-50/30 hover:bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex items-center gap-2.5 transition">
                    <div className="p-1.5 bg-emerald-100 rounded-lg text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-emerald-700">{passedCount}</div>
                      <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Passed</div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Right Quick Insights & Dynamic Recommendations panel (3 cols) */}
            <div className="md:col-span-3 md:border-l border-slate-100 pl-4 space-y-2.5 self-stretch flex flex-col justify-between">
              <div>
                <h4 className="text-[11px] font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>SEO Audit Recommendations</span>
                </h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-normal">
                  {validationIssues.length === 0 
                    ? "Fantastic! All metadata is optimized and follows indexation best practices." 
                    : `Address the ${validationIssues.length} issues highlighted below to lift your crawl eligibility score.`}
                </p>
              </div>

              {/* Simple action prompt */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-2 flex items-center justify-between text-[10px] text-slate-600">
                <span className="font-semibold">Need AI assistance?</span>
                <button
                  type="button"
                  onClick={() => setIsAgentOpen(true)}
                  className="bg-sky-600 hover:bg-sky-500 text-white font-bold py-1 px-2 rounded transition cursor-pointer text-[9px]"
                >
                  Ask Copilot
                </button>
              </div>
            </div>

          </div>
        </div>
        
        {/* LEFT COLUMN: Controls / Form Editor (7 cols) */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Header Tabs */}
            <div className="flex flex-wrap border-b border-slate-150 bg-slate-50 p-1.5 gap-1.5">
              <button
                id="tab-sitemap"
                onClick={() => setActiveTab('sitemap')}
                className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  activeTab === 'sitemap'
                    ? 'bg-white text-sky-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <FileCode className="w-4 h-4" />
                <span className="hidden sm:inline">{TRANSLATIONS[uiLang].sitemapBuilder}</span>
                <span className="sm:hidden">{uiLang === 'bn' ? 'সাইটম্যাপ' : 'Sitemap'}</span>
                <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 text-[10px] font-mono rounded-full font-medium">
                  {sitemapEntries.length}
                </span>
              </button>
              <button
                id="tab-robots"
                onClick={() => setActiveTab('robots')}
                className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  activeTab === 'robots'
                    ? 'bg-white text-sky-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span className="hidden sm:inline">{TRANSLATIONS[uiLang].robotsRulesLabel}</span>
                <span className="sm:hidden">{uiLang === 'bn' ? 'রোবটস' : 'Robots'}</span>
                <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 text-[10px] font-mono rounded-full font-medium">
                  {robotsRules.length}
                </span>
              </button>
              <button
                id="tab-htaccess"
                onClick={() => setActiveTab('htaccess')}
                className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  activeTab === 'htaccess'
                    ? 'bg-white text-sky-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Server className="w-4 h-4 text-rose-500" />
                <span className="hidden sm:inline">{TRANSLATIONS[uiLang].htaccessBuilder}</span>
                <span className="sm:hidden">.htaccess</span>
                <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 text-[10px] font-mono rounded-full font-medium">
                  Config
                </span>
              </button>
              <button
                id="tab-metadata"
                onClick={() => setActiveTab('metadata')}
                className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  activeTab === 'metadata'
                    ? 'bg-white text-sky-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Share2 className="w-4 h-4 text-indigo-500" />
                <span className="hidden sm:inline">{TRANSLATIONS[uiLang].ogXCards}</span>
                <span className="sm:hidden">{uiLang === 'bn' ? 'মেটাডাটা' : 'Metadata'}</span>
                <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 text-[10px] font-mono rounded-full font-medium">
                  SEO Tags
                </span>
              </button>
              <button
                id="tab-pseo"
                onClick={() => setActiveTab('pseo')}
                className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  activeTab === 'pseo'
                    ? 'bg-white text-sky-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Sparkles className="w-4 h-4 text-sky-500 animate-pulse" />
                <span className="hidden sm:inline">Programmatic SEO</span>
                <span className="sm:hidden">P-SEO</span>
                <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 text-[10px] font-mono rounded-full font-medium">
                  {generatedUrls.length} Pages
                </span>
              </button>
              <button
                id="tab-generator"
                onClick={() => {
                  setActiveTab('generator');
                  // Default to first file
                  if (!activeGeneratorFile) {
                    setActiveGeneratorFile('package.json');
                  }
                }}
                className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  activeTab === 'generator'
                    ? 'bg-white text-sky-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Folder className="w-4 h-4 text-emerald-500" />
                <span className="hidden sm:inline">{TRANSLATIONS[uiLang].folderGenerator}</span>
                <span className="sm:hidden">{uiLang === 'bn' ? 'জিপ জেন' : 'ZIP Gen'}</span>
                <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 text-[10px] font-mono rounded-full font-medium">
                  {Object.keys(generatorFiles).length}
                </span>
              </button>
              <button
                id="tab-guide"
                onClick={() => setActiveTab('guide')}
                className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  activeTab === 'guide'
                    ? 'bg-white text-sky-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <BookOpen className="w-4 h-4 text-amber-500" />
                <span className="hidden sm:inline">{uiLang === 'bn' ? 'ব্যবহারকারী নির্দেশিকা' : 'User Guide'}</span>
                <span className="sm:hidden">{uiLang === 'bn' ? 'গাইড' : 'Guide'}</span>
                <span className="bg-amber-100 text-amber-700 px-1.5 py-0.5 text-[10px] font-mono rounded-full font-medium">
                  Docs
                </span>
              </button>
              <button
                id="tab-modify-studio"
                onClick={() => setActiveTab('modify-studio')}
                className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  activeTab === 'modify-studio'
                    ? 'bg-white text-indigo-600 shadow-sm font-bold'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Sliders className="w-4 h-4 text-indigo-500" />
                <span className="hidden sm:inline">{uiLang === 'bn' ? 'মডিফাই স্টুডিও' : 'Modify Studio'}</span>
                <span className="sm:hidden">{uiLang === 'bn' ? 'মডিফাই' : 'Modify'}</span>
                <span className="bg-indigo-100 text-indigo-700 px-1.5 py-0.5 text-[10px] font-mono rounded-full font-medium">
                  {attachedFiles.length}
                </span>
              </button>
            </div>

            {/* Content Cards */}
            <div className={cardPaddingClass}>
              
              {/* SITEMAP BUILDER */}
              <AnimatePresence mode="wait">
                {activeTab === 'sitemap' && (
                  <motion.div
                    key="sitemap-tab"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                  >
                    {/* Presets and Helpers */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5 p-3.5 bg-slate-50 rounded-xl border border-slate-150">
                      <div>
                        <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                          <Sparkles className="w-3.5 h-3.5 text-sky-500" /> Choose Preset
                        </h4>
                        <p className="text-xs text-slate-500">Fast track setup configurations instantly</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          id="btn-preset-saas"
                          onClick={() => applySitemapPreset('saas')}
                          className="px-2.5 py-1.5 bg-white border border-slate-200 text-xs font-medium rounded-lg hover:border-sky-300 hover:text-sky-600 transition shadow-xs cursor-pointer"
                        >
                          SaaS Website
                        </button>
                        <button
                          id="btn-preset-ecommerce"
                          onClick={() => applySitemapPreset('ecommerce')}
                          className="px-2.5 py-1.5 bg-white border border-slate-200 text-xs font-medium rounded-lg hover:border-sky-300 hover:text-sky-600 transition shadow-xs cursor-pointer"
                        >
                          E-commerce
                        </button>
                        <button
                          id="btn-preset-minimal"
                          onClick={() => applySitemapPreset('minimal')}
                          className="px-2.5 py-1.5 bg-white border border-slate-200 text-xs font-medium rounded-lg hover:border-slate-300 text-slate-600 transition shadow-xs cursor-pointer"
                        >
                          Single Page
                        </button>
                      </div>
                    </div>

                    {/* Add Sitemap Entry Form */}
                    <form onSubmit={addSitemapEntry} className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6 items-end">
                      <div className="md:col-span-5">
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Relative Path <span className="text-red-400">*</span>
                        </label>
                        <div className="flex items-center">
                          <span className="bg-slate-150 border-r-0 border border-slate-200 px-3 py-1.5 text-sm text-slate-500 font-mono rounded-l-lg">
                            /
                          </span>
                          <input
                            id="input-sitemap-path"
                            type="text"
                            required
                            placeholder="about  (or leave blank for homepage)"
                            value={newSitemapPath}
                            onChange={(e) => setNewSitemapPath(e.target.value)}
                            className="w-full border border-slate-200 rounded-r-lg px-3 py-1.5 text-sm font-mono focus:border-sky-300 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="md:col-span-3">
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Frequency
                        </label>
                        <select
                          id="select-sitemap-freq"
                          value={newSitemapChangeFreq}
                          onChange={(e) => setNewSitemapChangeFreq(e.target.value as ChangeFrequency)}
                          className="w-full border border-slate-200 rounded-lg px-2 py-1.5 text-sm bg-white focus:border-sky-300 focus:outline-none"
                        >
                          <option value="always">Always</option>
                          <option value="hourly">Hourly</option>
                          <option value="daily">Daily</option>
                          <option value="weekly">Weekly</option>
                          <option value="monthly">Monthly</option>
                          <option value="yearly">Yearly</option>
                          <option value="never">Never</option>
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Priority ({newSitemapPriority.toFixed(1)})
                        </label>
                        <input
                          id="range-sitemap-priority"
                          type="range"
                          min="0.0"
                          max="1.0"
                          step="0.1"
                          value={newSitemapPriority}
                          onChange={(e) => setNewSitemapPriority(Number(e.target.value))}
                          className="w-full h-2 accent-sky-500"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <button
                          id="btn-add-sitemap"
                          type="submit"
                          className="w-full px-3 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer transition"
                        >
                          <Plus className="w-4 h-4" /> Add
                        </button>
                      </div>
                    </form>

                    {/* Sitemap Table / List */}
                    <div className="border border-slate-200 rounded-xl overflow-hidden mb-2">
                      <div className="bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider grid grid-cols-12 px-4 py-2 border-b border-slate-200">
                        <div className="col-span-5 md:col-span-6">Relative URL</div>
                        <div className="col-span-3 md:col-span-2 text-center text-[11px]">Frequency</div>
                        <div className="col-span-2 text-center text-[10px]">Priority</div>
                        <div className="col-span-2 text-right">Action</div>
                      </div>

                      <div className="divide-y divide-slate-100 max-h-[350px] overflow-y-auto">
                        {sitemapEntries.length === 0 ? (
                          <div className="p-8 text-center text-slate-400 text-sm italic">
                            No pages added. Click default preset or form above to build pages.
                          </div>
                        ) : (
                          sitemapEntries.map((entry) => (
                            <div
                              key={entry.id}
                              className="grid grid-cols-12 items-center px-4 py-2.5 hover:bg-slate-50 transition"
                            >
                              <div className="col-span-5 md:col-span-6 flex items-center gap-1 text-sm font-mono text-slate-700 truncate">
                                <span className="text-slate-400">/</span>
                                <input
                                  type="text"
                                  value={entry.path.startsWith('/') ? entry.path.slice(1) : entry.path}
                                  onChange={(e) => updateSitemapField(entry.id, 'path', '/' + e.target.value)}
                                  className="bg-transparent border-b border-transparent focus:border-slate-300 w-full focus:outline-none pr-2 font-mono"
                                />
                              </div>

                              <div className="col-span-3 md:col-span-2 text-center select-container">
                                <select
                                  value={entry.changefreq}
                                  onChange={(e) => updateSitemapField(entry.id, 'changefreq', e.target.value)}
                                  className="bg-transparent text-xs text-slate-600 font-medium focus:outline-none focus:border-slate-300 border-b border-transparent text-center"
                                >
                                  <option value="always">Always</option>
                                  <option value="hourly">Hourly</option>
                                  <option value="daily">Daily</option>
                                  <option value="weekly">Weekly</option>
                                  <option value="monthly">Monthly</option>
                                  <option value="yearly">Yearly</option>
                                  <option value="never">Never</option>
                                </select>
                              </div>

                              <div className="col-span-2 text-center">
                                <span className={`text-xs px-2 py-0.5 rounded-full font-bold font-mono ${
                                  entry.priority >= 0.8
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : entry.priority >= 0.5
                                    ? 'bg-sky-50 text-sky-700'
                                    : 'bg-slate-100 text-slate-600'
                                }`}>
                                  {entry.priority.toFixed(1)}
                                </span>
                              </div>

                              <div className="col-span-2 text-right">
                                <button
                                  type="button"
                                  onClick={() => deleteSitemapEntry(entry.id)}
                                  className="inline-flex text-rose-500 hover:bg-rose-50 p-1.5 rounded-lg transition text-xs font-semibold cursor-pointer"
                                  title="Delete Page"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ROBOTS.TXT BUILDER */}
                {activeTab === 'robots' && (
                  <motion.div
                    key="robots-tab"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                  >
                    {/* Presets and Helpers */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5 p-3.5 bg-slate-50 rounded-xl border border-slate-150">
                      <div>
                        <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                          <Sliders className="w-3.5 h-3.5 text-sky-500" /> Robots.txt Presets
                        </h4>
                        <p className="text-xs text-slate-500">Fast template settings for crawler optimization</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          id="btn-robots-preset-opt"
                          onClick={() => applyRobotsPreset('seo-optimized')}
                          className="px-2.5 py-1.5 bg-white border border-slate-200 text-xs font-medium rounded-lg hover:border-sky-300 hover:text-sky-600 transition shadow-xs cursor-pointer"
                        >
                          Google Recommended
                        </button>
                        <button
                          id="btn-robots-preset-block"
                          onClick={() => applyRobotsPreset('block-all')}
                          className="px-2.5 py-1.5 bg-white border border-slate-200 text-xs font-medium rounded-lg hover:border-rose-300 hover:text-rose-600 transition shadow-xs cursor-pointer"
                        >
                          Block Crawlers
                        </button>
                        <button
                          id="btn-robots-preset-unres"
                          onClick={() => applyRobotsPreset('unrestricted')}
                          className="px-2.5 py-1.5 bg-white border border-slate-200 text-xs font-medium rounded-lg hover:border-slate-300 text-slate-600 transition shadow-xs cursor-pointer"
                        >
                          Unrestricted Allow
                        </button>
                      </div>
                    </div>

                    {/* Add Robots Rule Form */}
                    <form onSubmit={addRobotsRule} className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6 items-end">
                      <div className="md:col-span-3">
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          User-Agent (Bot)
                        </label>
                        <input
                          id="input-robots-ua"
                          type="text"
                          required
                          placeholder="e.g. *, Googlebot"
                          value={newRobotsUserAgent}
                          onChange={(e) => setNewRobotsUserAgent(e.target.value)}
                          className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-sm focus:border-sky-300 focus:outline-none"
                        />
                      </div>

                      <div className="md:col-span-3">
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Permission Directive
                        </label>
                        <select
                          id="select-robots-type"
                          value={newRobotsType}
                          onChange={(e) => setNewRobotsType(e.target.value as 'Allow' | 'Disallow')}
                          className="w-full border border-slate-200 rounded-lg px-2 py-1.5 text-sm bg-white focus:border-sky-300 focus:outline-none"
                        >
                          <option value="Disallow">Disallow (Block path)</option>
                          <option value="Allow">Allow (Permit path)</option>
                        </select>
                      </div>

                      <div className="md:col-span-4">
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Crawl Path <span className="text-red-400">*</span>
                        </label>
                        <input
                          id="input-robots-path"
                          type="text"
                          required
                          placeholder="e.g. /admin or /api/"
                          value={newRobotsPath}
                          onChange={(e) => setNewRobotsPath(e.target.value)}
                          className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-mono focus:border-sky-300 focus:outline-none"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <button
                          id="btn-add-robots"
                          type="submit"
                          className="w-full px-3 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer transition"
                        >
                          <Plus className="w-4 h-4" /> Add
                        </button>
                      </div>
                    </form>

                    {/* Robots Rules List Table */}
                    <div className="border border-slate-200 rounded-xl overflow-hidden mb-2">
                      <div className="bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider grid grid-cols-12 px-4 py-2 border-b border-slate-200">
                        <div className="col-span-4">User-Agent</div>
                        <div className="col-span-3">Type</div>
                        <div className="col-span-3">Crawl Path</div>
                        <div className="col-span-2 text-right">Action</div>
                      </div>

                      <div className="divide-y divide-slate-100 max-h-[350px] overflow-y-auto">
                        {robotsRules.length === 0 ? (
                          <div className="p-8 text-center text-slate-400 text-sm italic">
                            No indexing exclusions set. All search robots can crawl everything.
                          </div>
                        ) : (
                          robotsRules.map((rule) => (
                            <div
                              key={rule.id}
                              className="grid grid-cols-12 items-center px-4 py-2 hover:bg-slate-50 transition"
                            >
                              <div className="col-span-4 font-semibold text-xs text-slate-800 font-mono">
                                {rule.userAgent}
                              </div>

                              <div className="col-span-3">
                                <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                                  rule.type === 'Allow'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-rose-50 text-rose-700'
                                }`}>
                                  {rule.type}
                                </span>
                              </div>

                              <div className="col-span-3 text-xs font-mono text-slate-600 select-all">
                                {rule.path}
                              </div>

                              <div className="col-span-2 text-right">
                                <button
                                  type="button"
                                  onClick={() => deleteRobotsRule(rule.id)}
                                  className="inline-flex text-rose-500 hover:bg-rose-50 p-1.5 rounded-lg transition text-xs font-semibold cursor-pointer"
                                  title="Delete Rule"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Crawler Tree Visualizer Segment */}
                    <div className="mt-8 pt-6 border-t border-slate-200">
                      <div className="bg-slate-100 p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <Bot className="w-5 h-5 text-indigo-600 animate-bounce" />
                            <h4 className="text-sm font-bold text-slate-800">Crawl Indexability Simulator</h4>
                          </div>
                          <p className="text-xs text-slate-500 mt-1">
                            An interactive visual map of directories simulated in real-time under robots.txt patterns.
                          </p>
                        </div>

                        {/* Bot Select controls */}
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <label className="text-xs font-semibold text-slate-600">Simulate Agent:</label>
                          <select
                            value={simulatorAgent}
                            onChange={(e) => setSimulatorAgent(e.target.value)}
                            className="bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-slate-700 focus:outline-none focus:border-indigo-400"
                          >
                            {uniqueUserAgents.map((agent) => (
                              <option key={agent} value={agent}>
                                {agent === '*' ? 'Global Default (*)' : agent}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Interactive Test custom path input */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6 p-4 bg-indigo-50/35 border border-indigo-100/50 rounded-xl">
                        <div className="md:col-span-8">
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Test a Specific Path in Real-time
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-xs">/</span>
                            <input
                              type="text"
                              placeholder="e.g. downloads/sensitive-docs.pdf"
                              value={testPath}
                              onChange={(e) => setTestPath(e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded-lg pl-6 pr-3 py-1.5 text-xs font-mono text-slate-800 focus:outline-none focus:border-indigo-400"
                            />
                          </div>
                        </div>
                        <div className="md:col-span-4 flex flex-col justify-end">
                          <div className="h-[28px] flex items-center">
                            {testPath.trim() ? (
                              (() => {
                                const cleanPath = testPath.startsWith('/') ? testPath : '/' + testPath;
                                const check = checkPathIndexability(cleanPath, simulatorAgent);
                                return (
                                  <div className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold leading-none ${
                                    check.allowed 
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                                      : 'bg-rose-50 text-rose-700 border border-rose-100'
                                  }`}>
                                    {check.allowed ? (
                                      <>
                                        <Unlock className="w-3.5 h-3.5" />
                                        <span>Crawlable (Allowed)</span>
                                      </>
                                    ) : (
                                      <>
                                        <Lock className="w-3.5 h-3.5" />
                                        <span>Blocked (No-index)</span>
                                      </>
                                    )}
                                  </div>
                                );
                              })()
                            ) : (
                              <span className="text-[10px] text-slate-400 italic font-medium">Enter path above to test index safety</span>
                            )}
                          </div>
                        </div>
                        {testPath.trim() && (
                          <div className="md:col-span-12">
                            <p className="text-[10px] font-mono text-slate-500 bg-white p-2 rounded border border-slate-100 select-all">
                              <strong>Decision:</strong> {(() => {
                                const cleanPath = testPath.startsWith('/') ? testPath : '/' + testPath;
                                return checkPathIndexability(cleanPath, simulatorAgent).explanation;
                              })()}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Tree visual view */}
                      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                        <div className="grid grid-cols-12 bg-slate-50 border-b border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-500">
                          <div className="col-span-6 md:col-span-5">Simulated Path (Directory Map)</div>
                          <div className="col-span-3 text-center">Crawler Status</div>
                          <div className="col-span-3 md:col-span-4 font-bold text-sky-650">Matching Robots Directive</div>
                        </div>

                        <div className="divide-y divide-slate-100 font-mono text-xs max-h-[420px] overflow-y-auto">
                          {simulatedTree.map((item, idx) => {
                            const checkResult = checkPathIndexability(item.path, simulatorAgent);
                            const indentClass = item.level === 0 ? '' 
                                              : item.level === 1 ? 'pl-4' 
                                              : 'pl-8';
                            return (
                              <div 
                                key={idx} 
                                className={`grid grid-cols-12 items-center px-4 py-2 hover:bg-slate-50 transition-all ${
                                  !checkResult.allowed ? 'bg-rose-50/10' : ''
                                }`}
                              >
                                {/* Folders and files map */}
                                <div className={`col-span-6 md:col-span-5 flex items-center gap-2 ${indentClass}`}>
                                  {item.level > 0 && (
                                    <span className="text-slate-300 font-normal select-none">
                                      ├─
                                    </span>
                                  )}
                                  {item.isFolder ? (
                                    <Folder className="w-4 h-4 text-amber-500 shrink-0" />
                                  ) : (
                                    <FileText className="w-4 h-4 text-sky-500 shrink-0" />
                                  )}
                                  <span className="truncate text-slate-700 font-medium select-all" title={item.path}>
                                    {item.path === '/' ? '/' : item.path}
                                  </span>
                                </div>

                                {/* Index status badge */}
                                <div className="col-span-3 flex justify-center">
                                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                    checkResult.allowed
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                      : 'bg-rose-50 text-rose-700 border border-rose-100'
                                  }`}>
                                    {checkResult.allowed ? (
                                      <>
                                        <Unlock className="w-3 h-3 text-emerald-500 shrink-0" />
                                        <span>Crawlable</span>
                                      </>
                                    ) : (
                                      <>
                                        <Lock className="w-3 h-3 text-rose-500 shrink-0" />
                                        <span>Blocked</span>
                                      </>
                                    )}
                                  </span>
                                </div>

                                {/* Matching Rule Context */}
                                <div className="col-span-3 md:col-span-4 text-[10px] text-slate-500 truncate" title={checkResult.explanation}>
                                  {checkResult.matchedRule ? (
                                    <span className="text-indigo-600 font-semibold bg-indigo-50 px-1.5 py-0.5 rounded">
                                      {checkResult.matchedRule.type}: {checkResult.matchedRule.path}
                                    </span>
                                  ) : (
                                    <span className="italic text-slate-400">Default (Allowed)</span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Educational explanation blocks */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 bg-slate-50 p-4 rounded-xl border border-slate-150">
                        <div className="space-y-1">
                          <h5 className="text-xs font-bold text-slate-700 flex items-center gap-1">
                            <Shield className="w-3.5 h-3.5 text-emerald-500" /> What does Allowed mean?
                          </h5>
                          <p className="text-[11px] text-slate-500 leading-relaxed">
                            Search engine crawlers are permitted to access this path. These pages will be analysed, indexable, and are qualified to rank on search engine results.
                          </p>
                        </div>
                        <div className="space-y-1">
                          <h5 className="text-xs font-bold text-slate-700 flex items-center gap-1">
                            <ShieldAlert className="w-3.5 h-3.5 text-rose-500" /> What does Blocked mean?
                          </h5>
                          <p className="text-[11px] text-slate-500 leading-relaxed">
                            Crawlers will immediately cease scanning once they read the <code>Disallow</code> rule. Keep secret databases, system paths, and caching logs fully Blocked.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* APACHE .HTACCESS BUILDER */}
                {activeTab === 'htaccess' && (
                  <motion.div
                    key="htaccess-tab"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-6"
                  >
                    {/* Header Banner */}
                    <div className="bg-slate-50 rounded-2xl p-5 border border-slate-150 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-rose-50 text-rose-600 rounded-md font-mono text-[10px] font-bold border border-rose-100 uppercase">Apache Webserver</span>
                          <span className="px-2 py-0.5 bg-sky-50 text-sky-600 rounded-md font-mono text-[10px] font-bold border border-sky-100 uppercase">cPanel Compatible</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">
                          {uiLang === 'bn' ? 'অ্যাপাচি .htaccess রিডাইরেকশন এবং অপ্টিমাইজেশান' : 'Apache .htaccess Redirects & Performance'}
                        </h3>
                        <p className="text-xs text-slate-500 max-w-xl">
                          {uiLang === 'bn' 
                            ? 'আপনার cPanel বা হোস্টিং ডিরেক্টরির জন্য সর্বোচ্চ এসইও কর্মক্ষমতা নিশ্চিত করুন। এই কনফিগারেশনটি এইচটিটিপিএস জোরদার করে, ডাব্লুডাব্লুডাব্লু সমাধান করে এবং সাইট স্পিড উন্নত করে।'
                            : 'Ensure maximum SEO performance and page speed for Apache servers. This configuration handles HTTPS enforcement, canonical domain resolution, and cPanel-specific subfolder SPAs.'}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setHtaccessHttpsRedirect(true);
                            setHtaccessWwwRedirect('www');
                            setHtaccessSpaRedirect(true);
                            setHtaccessSpaSubfolder('/seo');
                            setHtaccessGzip(true);
                            setHtaccessCaching(true);
                            setHtaccessSecurityHeaders(true);
                            setHtaccessBlockBadBots(false);
                          }}
                          className="px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-600 rounded-lg text-xs font-medium cursor-pointer transition shadow-xs animate-none"
                        >
                          {uiLang === 'bn' ? 'রিসেট করুন' : 'Reset Defaults'}
                        </button>
                      </div>
                    </div>

                    {/* Controls Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      
                      {/* Left Column: Directives */}
                      <div className="bg-white border border-slate-150 rounded-2xl p-5 space-y-4">
                        <h4 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2 mb-3 flex items-center gap-2">
                          <Sliders className="w-4 h-4 text-rose-500" />
                          {uiLang === 'bn' ? 'রিডাইরেক্ট এবং ক্যানোনিকাল রুলস' : 'Redirection & Canonicalization'}
                        </h4>

                        {/* HTTPS Redirect */}
                        <div className="flex items-start justify-between p-3 rounded-xl hover:bg-slate-50 transition border border-slate-100">
                          <div className="space-y-0.5 pr-2">
                            <label className="text-xs font-bold text-slate-700 block cursor-pointer" htmlFor="ht-https">
                              {uiLang === 'bn' ? 'এসএসএল (HTTPS) জোরদার করুন' : 'Enforce SSL (HTTPS)'}
                            </label>
                            <span className="text-[11px] text-slate-400 block leading-tight">
                              {uiLang === 'bn' ? 'সকল অবিক্রিত HTTP রুটকে স্বয়ংক্রিয়ভাবে সুরক্ষিত HTTPS-এ রিডাইরেক্ট করে।' : 'Redirect all unsafe HTTP connections automatically to secure HTTPS.'}
                            </span>
                          </div>
                          <input
                            id="ht-https"
                            type="checkbox"
                            checked={htaccessHttpsRedirect}
                            onChange={(e) => setHtaccessHttpsRedirect(e.target.checked)}
                            className="w-4 h-4 text-sky-600 border-slate-300 rounded-sm focus:ring-sky-500 mt-0.5 cursor-pointer"
                          />
                        </div>

                        {/* WWW Domain Redirection */}
                        <div className="p-3 rounded-xl hover:bg-slate-50 transition border border-slate-100 space-y-2">
                          <div>
                            <label className="text-xs font-bold text-slate-700 block cursor-pointer">
                              {uiLang === 'bn' ? 'ডোমেইন ক্যানোনিকাল রিডাইরেক্ট (WWW)' : 'Canonical Domain Redirect (WWW)'}
                            </label>
                            <span className="text-[11px] text-slate-400 block leading-tight">
                              {uiLang === 'bn' ? 'সার্চ ইঞ্জিনের জন্য একটি নির্দিষ্ট ডোমেন বিন্যাস (www সহ বা ছাড়া) নির্ধারণ করে।' : 'Prevent duplicate content penalties by enforcing single canonical format.'}
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5 pt-1">
                            {(['none', 'www', 'non-www'] as const).map((pref) => (
                              <button
                                key={pref}
                                type="button"
                                onClick={() => setHtaccessWwwRedirect(pref)}
                                className={`py-1.5 px-2.5 rounded-lg text-xs font-semibold cursor-pointer border text-center transition-all ${
                                  htaccessWwwRedirect === pref
                                    ? 'bg-rose-50 border-rose-200 text-rose-700 font-bold'
                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                {pref === 'none' && (uiLang === 'bn' ? 'রিডাইরেক্ট নেই' : 'No Redirect')}
                                {pref === 'www' && (uiLang === 'bn' ? 'www. জোরদার' : 'Force www')}
                                {pref === 'non-www' && (uiLang === 'bn' ? 'non-www জোরদার' : 'Force non-www')}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* SPA Client Side Routing fallback */}
                        <div className="p-3 rounded-xl hover:bg-slate-50 transition border border-slate-100 space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="space-y-0.5 pr-2">
                              <label className="text-xs font-bold text-slate-700 block cursor-pointer" htmlFor="ht-spa">
                                {uiLang === 'bn' ? 'স্ট্যাটিক SPA রাউটিং ফলব্যাক' : 'Single Page App (SPA) Fallback'}
                              </label>
                              <span className="text-[11px] text-slate-400 block leading-tight">
                                {uiLang === 'bn' ? 'রিয়্যাক্ট রাউটার ব্যবহার করার সময় ৪MD৪ এর পরিবর্তে ইনডেক্স ফাইলে রাউট রিডাইরেক্ট করে।' : 'Rewrites unknown directories to index.html to allow React/Vite client routers.'}
                              </span>
                            </div>
                            <input
                              id="ht-spa"
                              type="checkbox"
                              checked={htaccessSpaRedirect}
                              onChange={(e) => setHtaccessSpaRedirect(e.target.checked)}
                              className="w-4 h-4 text-sky-600 border-slate-300 rounded-sm focus:ring-sky-500 mt-0.5 cursor-pointer"
                            />
                          </div>

                          {htaccessSpaRedirect && (
                            <div className="space-y-1.5 pt-1.5 border-t border-slate-100">
                              <label className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                                <FileCode2 className="w-3.5 h-3.5 text-rose-500" />
                                {uiLang === 'bn' ? 'সাবফোল্ডার ডিরেক্টরি পাথ (e.g. /seo)' : 'Target cPanel Subfolder Path (e.g. /seo)'}
                              </label>
                              <input
                                type="text"
                                value={htaccessSpaSubfolder}
                                onChange={(e) => setHtaccessSpaSubfolder(e.target.value)}
                                placeholder="e.g. /seo or /"
                                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 font-mono text-slate-700 focus:bg-white focus:ring-2 focus:ring-rose-200 focus:border-rose-400 outline-none transition"
                              />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Right Column: Performance and Security */}
                      <div className="bg-white border border-slate-150 rounded-2xl p-5 space-y-4">
                        <h4 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2 mb-3 flex items-center gap-2">
                          <Shield className="w-4 h-4 text-emerald-500" />
                          {uiLang === 'bn' ? 'পারফরম্যান্স ও নিরাপত্তা অপ্টিমাইজেশান' : 'Performance & Security Perks'}
                        </h4>

                        {/* Gzip Compression */}
                        <div className="flex items-start justify-between p-3 rounded-xl hover:bg-slate-50 transition border border-slate-100">
                          <div className="space-y-0.5 pr-2">
                            <label className="text-xs font-bold text-slate-700 block cursor-pointer" htmlFor="ht-gzip">
                              {uiLang === 'bn' ? 'জিপ কম্প্রেস করুন (mod_deflate)' : 'Enable GZIP Compression'}
                            </label>
                            <span className="text-[11px] text-slate-400 block leading-tight">
                              {uiLang === 'bn' ? 'এইচটিএমএল, সিএসএস, এবং জেএস ফাইলের সাইট ডেলিভারি স্পিড প্রায় ৭০% পর্যন্ত বাড়িয়ে তোলে।' : 'Compress text-based files on-the-fly to reduce response size by up to 70%.'}
                            </span>
                          </div>
                          <input
                            id="ht-gzip"
                            type="checkbox"
                            checked={htaccessGzip}
                            onChange={(e) => setHtaccessGzip(e.target.checked)}
                            className="w-4 h-4 text-sky-600 border-slate-300 rounded-sm focus:ring-sky-500 mt-0.5 cursor-pointer"
                          />
                        </div>

                        {/* Cache Expiry Header */}
                        <div className="flex items-start justify-between p-3 rounded-xl hover:bg-slate-50 transition border border-slate-100">
                          <div className="space-y-0.5 pr-2">
                            <label className="text-xs font-bold text-slate-700 block cursor-pointer" htmlFor="ht-cache">
                              {uiLang === 'bn' ? 'ব্রাউজার ক্যাশিং বাড়ান (Expires)' : 'Enable Browser Caching'}
                            </label>
                            <span className="text-[11px] text-slate-400 block leading-tight">
                              {uiLang === 'bn' ? 'স্ট্যাটিক ইমেজ এবং অ্যাসেট ব্রাউজারে ক্যাশ রেখে সাইটের পেজ লোডিং গতি বাড়ায়।' : 'Instruct client browsers to cache static images, styles and scripts locally.'}
                            </span>
                          </div>
                          <input
                            id="ht-cache"
                            type="checkbox"
                            checked={htaccessCaching}
                            onChange={(e) => setHtaccessCaching(e.target.checked)}
                            className="w-4 h-4 text-sky-600 border-slate-300 rounded-sm focus:ring-sky-500 mt-0.5 cursor-pointer"
                          />
                        </div>

                        {/* Security Headers */}
                        <div className="flex items-start justify-between p-3 rounded-xl hover:bg-slate-50 transition border border-slate-100">
                          <div className="space-y-0.5 pr-2">
                            <label className="text-xs font-bold text-slate-700 block cursor-pointer" htmlFor="ht-sec">
                              {uiLang === 'bn' ? 'অতিরিক্ত নিরাপত্তা হেডার জোরদার' : 'Inject Security Headers'}
                            </label>
                            <span className="text-[11px] text-slate-400 block leading-tight">
                              {uiLang === 'bn' ? 'X-Frame-Options এবং X-Content-Type-Options যুক্ত করে আপনার অ্যাপ্লিকেশন নিরাপদ করে।' : 'Appends strict protection headers to deter clickjacking and script-sniffing.'}
                            </span>
                          </div>
                          <input
                            id="ht-sec"
                            type="checkbox"
                            checked={htaccessSecurityHeaders}
                            onChange={(e) => setHtaccessSecurityHeaders(e.target.checked)}
                            className="w-4 h-4 text-sky-600 border-slate-300 rounded-sm focus:ring-sky-500 mt-0.5 cursor-pointer"
                          />
                        </div>

                        {/* Block Bad bots */}
                        <div className="flex items-start justify-between p-3 rounded-xl hover:bg-slate-50 transition border border-slate-100">
                          <div className="space-y-0.5 pr-2">
                            <label className="text-xs font-bold text-slate-700 block cursor-pointer" htmlFor="ht-bots">
                              {uiLang === 'bn' ? 'ক্ষতিকারক বট এবং স্ক্র্যাপার ব্লক' : 'Block Malicious Scraping Bots'}
                            </label>
                            <span className="text-[11px] text-slate-400 block leading-tight">
                              {uiLang === 'bn' ? 'সার্ভার ব্যান্ডউইথ বাঁচাতে ক্ষতিকর বট (Ahrefs, Semrush, Copyscape) ব্লক করে।' : 'Blocks aggressive web SEO crawlers that drain server bandwidth and steal content.'}
                            </span>
                          </div>
                          <input
                            id="ht-bots"
                            type="checkbox"
                            checked={htaccessBlockBadBots}
                            onChange={(e) => setHtaccessBlockBadBots(e.target.checked)}
                            className="w-4 h-4 text-sky-600 border-slate-300 rounded-sm focus:ring-sky-500 mt-0.5 cursor-pointer"
                          />
                        </div>

                      </div>
                    </div>

                    {/* How to deploy info card */}
                    <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-4.5 text-xs text-sky-800 space-y-1.5">
                      <h5 className="font-bold flex items-center gap-1.5">
                        <Info className="w-4 h-4 text-sky-500" />
                        {uiLang === 'bn' ? 'হোস্টিং সার্ভারে কীভাবে এটি আপলোড করবেন?' : 'How to deploy your .htaccess to cPanel / Apache'}
                      </h5>
                      <p className="leading-relaxed">
                        {uiLang === 'bn'
                          ? '১. উপরোক্ত কোড কপি করুন অথবা ফাইলটি ডাউনলোড করুন।'
                          : '1. Copy the code from the right preview panel or download the configuration.'}
                      </p>
                      <p className="leading-relaxed">
                        {uiLang === 'bn'
                          ? '২. cPanel ফোল্ডারে (সাধারণত public_html অথবা আপনার সাবডিরেক্টরি) প্রবেশ করুন।'
                          : '2. Go to your cPanel File Manager and open the root of your application.'}
                      </p>
                      <p className="leading-relaxed">
                        {uiLang === 'bn'
                          ? '৩. ".htaccess" নামে একটি নতুন ফাইল তৈরি করে কোডটি পেস্ট করুন। ফাইলটি লুকানো থাকতে পারে, সেটিংস থেকে "Show Hidden Files" চালু করে নিন।'
                          : '3. Create a new file named strictly `.htaccess` and paste the content inside. Make sure "Show Hidden Files" is enabled in your cPanel settings.'}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* METADATA OG & X CARD BUILDER */}
                {activeTab === 'metadata' && (
                  <motion.div
                    key="metadata-tab"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-6"
                  >
                    {/* Visual card header */}
                    <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider">
                          {TRANSLATIONS[uiLang].ogHeaderTitle}
                        </h4>
                        <p className="text-xs text-indigo-700 mt-0.5 leading-relaxed">
                          {TRANSLATIONS[uiLang].ogHeaderSubtitle}
                        </p>
                      </div>
                    </div>

                    {/* Editor Form Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Open Graph Title <span className="text-red-400">*</span>
                        </label>
                        <input
                          id="meta-title-input"
                          type="text"
                          value={ogConfig.title}
                          onChange={(e) => setOgConfig({ ...ogConfig, title: e.target.value })}
                          placeholder="My Awesome Website Page Title"
                          className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:border-sky-300 focus:outline-none font-medium"
                        />
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-[10px] text-slate-400">Recommended: max 60 chars</span>
                          <span className={`text-[10px] font-bold ${ogConfig.title.length > 60 ? 'text-amber-500' : 'text-slate-400'}`}>
                            {ogConfig.title.length}/60 chars
                          </span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Page Type
                        </label>
                        <select
                          id="meta-type-select"
                          value={ogConfig.type}
                          onChange={(e) => setOgConfig({ ...ogConfig, type: e.target.value })}
                          className="w-full border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-800 bg-white focus:border-sky-300 focus:outline-none"
                        >
                          <option value="website">website</option>
                          <option value="article">article</option>
                          <option value="blog">blog</option>
                          <option value="product">product</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Meta Description <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        id="meta-desc-textarea"
                        rows={3}
                        value={ogConfig.description}
                        onChange={(e) => setOgConfig({ ...ogConfig, description: e.target.value })}
                        placeholder="Provide a clear, snappy description of this page..."
                        className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:border-sky-300 focus:outline-none"
                      />
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-[10px] text-slate-400">Recommended: 40 - 155 chars</span>
                        <span className={`text-[10px] font-bold ${ogConfig.description.length > 155 || ogConfig.description.length < 40 ? 'text-amber-500' : 'text-slate-400'}`}>
                          {ogConfig.description.length}/155 chars
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        SEO Keywords (Comma-separated)
                      </label>
                      <div className="relative flex items-center">
                        <input
                          id="meta-keywords-input"
                          type="text"
                          value={ogConfig.keywords || ''}
                          onChange={(e) => setOgConfig({ ...ogConfig, keywords: e.target.value })}
                          placeholder="e.g. sitemap, robots, search engine marketing, TFS Bangladesh"
                          className="w-full border border-slate-200 rounded-lg px-3 py-1.5 pr-10 text-xs text-slate-800 focus:border-sky-300 focus:outline-none"
                        />
                        {ogConfig.keywords && (
                          <button
                            type="button"
                            onClick={() => setOgConfig({ ...ogConfig, keywords: '' })}
                            className="absolute right-2.5 text-slate-400 hover:text-slate-600 font-bold text-xs"
                            title="Clear all keywords"
                          >
                            ×
                          </button>
                        )}
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-[10px] text-slate-400">Separate keywords with commas. They will be added to the &lt;meta name="keywords"&gt; header.</span>
                        <span className="text-[10px] text-slate-400 font-bold">
                          {(ogConfig.keywords ? ogConfig.keywords.split(',').filter(k => k.trim()).length : 0)} keywords
                        </span>
                      </div>
                      
                      {ogConfig.keywords && ogConfig.keywords.split(',').filter(k => k.trim()).length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2 p-2 bg-slate-50 border border-slate-100 rounded-lg">
                          {ogConfig.keywords.split(',').map((kw, idx) => {
                            const trimmed = kw.trim();
                            if (!trimmed) return null;
                            return (
                              <span
                                key={idx}
                                className="inline-flex items-center gap-1 px-2 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded text-[10px] font-medium transition hover:bg-indigo-100"
                              >
                                {trimmed}
                                <button
                                  type="button"
                                  onClick={() => {
                                    const currentKws = ogConfig.keywords ? ogConfig.keywords.split(',') : [];
                                    const updated = currentKws
                                      .filter((_, i) => i !== idx)
                                      .map(k => k.trim())
                                      .filter(Boolean)
                                      .join(', ');
                                    setOgConfig({ ...ogConfig, keywords: updated });
                                  }}
                                  className="hover:text-red-500 font-bold ml-1 text-[9px] shrink-0"
                                >
                                  ×
                                </button>
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Page Path / Relative URL
                        </label>
                        <div className="flex items-center">
                          <span className="bg-slate-150 border border-r-0 border-slate-200 px-2 py-1.5 text-xs text-slate-500 font-mono rounded-l-lg truncate max-w-[140px]">
                            {websiteUrl.replace(/^https?:\/\//i, '')}
                          </span>
                          <input
                            id="meta-path-input"
                            type="text"
                            value={ogConfig.url}
                            onChange={(e) => {
                              let path = e.target.value;
                              if (path && !path.startsWith('/') && !path.startsWith('http')) {
                                path = '/' + path;
                              }
                              setOgConfig({ ...ogConfig, url: path });
                            }}
                            placeholder="/"
                            className="w-full border border-slate-250 rounded-r-lg px-3 py-1.5 text-xs text-slate-800 font-mono focus:border-sky-300 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Brand / Site Name
                        </label>
                        <input
                          id="meta-sitename-input"
                          type="text"
                          value={ogConfig.siteName}
                          onChange={(e) => setOgConfig({ ...ogConfig, siteName: e.target.value })}
                          placeholder="e.g. TFS Bangladesh"
                          className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:border-sky-300 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Language & localization settings panel */}
                    <div className="border border-slate-200/85 rounded-xl bg-slate-50/50 p-4 space-y-4">
                      <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
                        <Languages className="w-5 h-5 text-indigo-500" />
                        <div>
                          <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                            Language & Internationalization (hreflang)
                          </h5>
                          <p className="text-[10px] text-slate-500 mt-0.5">
                            Configure regional localizations, HTML lang tags, and link hreflang alternates to eliminate duplicate search penalty risks for regional copy variants.
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                            HTML document lang
                          </label>
                          <input
                            type="text"
                            value={ogConfig.htmlLang || 'en'}
                            onChange={(e) => setOgConfig({ ...ogConfig, htmlLang: e.target.value })}
                            placeholder="e.g. en"
                            className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:border-sky-300 focus:outline-none font-mono"
                          />
                          <span className="text-[9px] text-slate-400 mt-0.5 block">&lt;html lang="{ogConfig.htmlLang || 'en'}"&gt;</span>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                            OG Locale (og:locale)
                          </label>
                          <input
                            type="text"
                            value={ogConfig.ogLocale || 'en_US'}
                            onChange={(e) => setOgConfig({ ...ogConfig, ogLocale: e.target.value })}
                            placeholder="e.g. en_US"
                            className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:border-sky-300 focus:outline-none font-mono"
                          />
                          <span className="text-[9px] text-slate-400 mt-0.5 block">og:locale tag</span>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                            OG Alternate Locales
                          </label>
                          <input
                            type="text"
                            value={ogConfig.alternateLocales ? ogConfig.alternateLocales.join(', ') : ''}
                            onChange={(e) => {
                              const arr = e.target.value.split(',').map(x => x.trim()).filter(Boolean);
                              setOgConfig({ ...ogConfig, alternateLocales: arr });
                            }}
                            placeholder="e.g. es_ES, fr_FR, de_DE"
                            className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:border-sky-300 focus:outline-none font-mono"
                          />
                          <span className="text-[9px] text-slate-400 mt-0.5 block">og:locale:alternate tags</span>
                        </div>
                      </div>

                      {/* Sync toggles */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white p-2.5 rounded-lg border border-slate-150">
                        <div className="text-[10px] font-bold text-slate-500 uppercase shrink-0">Integration Preferences:</div>
                        <div className="flex flex-wrap items-center gap-4">
                          <label className="flex items-center gap-1.5 text-[10.5px] text-slate-600 font-semibold cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={generateMetaHreflang}
                              onChange={(e) => setGenerateMetaHreflang(e.target.checked)}
                              className="w-3.5 h-3.5 rounded border-slate-300 text-sky-600 focus:ring-sky-502"
                            />
                            <span>Inject hreflang links into Header Output</span>
                          </label>

                          <label className="flex items-center gap-1.5 text-[10.5px] text-slate-600 font-semibold cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={generateSitemapHreflang}
                              onChange={(e) => setGenerateSitemapHreflang(e.target.checked)}
                              className="w-3.5 h-3.5 rounded border-slate-300 text-sky-600 focus:ring-sky-502"
                            />
                            <span>Inject into Sitemap XML (xhtml:link)</span>
                          </label>
                        </div>
                      </div>

                      {/* Hreflang entry generator list */}
                      <div className="space-y-2 pt-2 border-t border-slate-100">
                        <span className="block text-[10px] font-bold text-slate-700 uppercase tracking-wide">
                          Configure hreflang Alternate Language Variants Mapping
                        </span>
                        <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
                          <table className="min-w-full divide-y divide-slate-100 text-left text-xs">
                            <thead className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                              <tr>
                                <th className="px-3 py-1.5">Language/Locale code</th>
                                <th className="px-3 py-1.5">Target Path / Absolute URL Variant</th>
                                <th className="px-3 py-1.5 text-right font-bold">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 font-mono text-slate-700 text-[11px]">
                              {hreflangs.length === 0 ? (
                                <tr>
                                  <td colSpan={3} className="px-3 py-4 text-center text-slate-405 italic">
                                    No custom hreflang alternative languages configured. Add one below!
                                  </td>
                                </tr>
                              ) : (
                                hreflangs.map((alt) => (
                                  <tr key={alt.id} className="hover:bg-slate-50/50">
                                    <td className="px-3 py-2 font-bold text-slate-800">
                                      <input
                                        type="text"
                                        value={alt.lang}
                                        onChange={(e) => {
                                          setHreflangs(hreflangs.map(k => k.id === alt.id ? { ...k, lang: e.target.value.trim() } : k));
                                        }}
                                        className="bg-transparent border-b border-transparent hover:border-slate-300 focus:border-sky-500 focus:outline-none font-bold text-slate-800 w-16"
                                      />
                                    </td>
                                    <td className="px-3 py-2 text-slate-600">
                                      <input
                                        type="text"
                                        value={alt.url}
                                        onChange={(e) => {
                                          setHreflangs(hreflangs.map(k => k.id === alt.id ? { ...k, url: e.target.value.trim() } : k));
                                        }}
                                        className="bg-transparent border-b border-transparent hover:border-slate-300 focus:border-sky-500 focus:outline-none text-slate-650 w-full"
                                      />
                                    </td>
                                    <td className="px-3 py-2 text-right">
                                      <button
                                        type="button"
                                        onClick={() => setHreflangs(hreflangs.filter(k => k.id !== alt.id))}
                                        className="p-1 hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition rounded cursor-pointer"
                                        title="Remove alternate"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </td>
                                  </tr>
                                ))
                              )}
                            </tbody>
                          </table>
                        </div>

                        {/* Inline form to add alternate lang mapping */}
                        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                          <div className="flex-1 sm:flex-none sm:w-1/4">
                            <input
                              type="text"
                              placeholder="e.g. es-mx"
                              value={newHreflangCode}
                              onChange={(e) => setNewHreflangCode(e.target.value)}
                              className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-300 font-mono"
                            />
                          </div>
                          <div className="flex-1">
                            <input
                              type="text"
                              placeholder="Subfolder pattern: /es/ or Absolute: https://es.tfsbd.com/"
                              value={newHreflangUrl}
                              onChange={(e) => setNewHreflangUrl(e.target.value)}
                              className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-300 font-mono"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              if (!newHreflangCode.trim() || !newHreflangUrl.trim()) return;
                              const newAlt: HreflangEntry = {
                                id: Date.now().toString(),
                                lang: newHreflangCode.trim().toLowerCase(),
                                url: newHreflangUrl.trim()
                              };
                              setHreflangs([...hreflangs, newAlt]);
                              setNewHreflangCode('');
                              setNewHreflangUrl('');
                            }}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-1.5 px-3.5 rounded-lg flex items-center gap-1 cursor-pointer transition shrink-0"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add alternate
                          </button>
                        </div>
                        
                        {/* Best-Practice Diagnostic Indicators */}
                        <div className="bg-slate-100/80 p-3 rounded-lg border border-slate-150 text-[10px] text-slate-600 font-sans space-y-1.5">
                          <div className="font-bold text-slate-700 uppercase tracking-widest text-[8px] mb-1">🌍 SEO Crawl Health Diagnostics: Group-Alternates checking</div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-emerald-600 font-bold">✔️ Self-Referential Validation:</span>
                            <span>Includes self-referencing alternate locale <strong>hreflang="{ogConfig.htmlLang || 'en'}"</strong> mapping current canonical paths automatically.</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-emerald-600 font-bold">✔️ Duplicate Penalty Audits:</span>
                            <span>Directly informs search spiders about locale equivalents, indexing original contents properly in domestic search pages.</span>
                          </div>
                          {hreflangs.length > 0 && !hreflangs.some(h => h.lang === 'x-default') && (
                            <div className="flex items-center gap-1.5 text-amber-700">
                              <span className="text-amber-500 font-bold">⚠️ Internationalization Tip:</span>
                              <span>Consider defining an <strong>"x-default"</strong> hreflang mapping for non-targeted fallback audience routing (Google best practices).</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="border border-slate-150 rounded-xl p-4 bg-slate-50 space-y-3.5">
                      <div className="flex items-center justify-between">
                        <h5 className="text-xs font-bold text-slate-700 uppercase tracking-tight">
                          Open Graph Social Share Illustration
                        </h5>
                        <div className="flex gap-1.5">
                          {['technology', 'business', 'nature', 'abstract'].map((cat) => (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => {
                                const randNum = Math.floor(Math.random() * 100) + 1;
                                let placeholderUrl = '';
                                if (cat === 'technology') placeholderUrl = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=60';
                                else if (cat === 'business') placeholderUrl = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60';
                                else if (cat === 'nature') placeholderUrl = 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&auto=format&fit=crop&q=60';
                                else placeholderUrl = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60';

                                setOgConfig({
                                  ...ogConfig,
                                  imageUrl: placeholderUrl,
                                  imageAlt: `${cat} visual graphic thumbnail`
                                });
                              }}
                              className="px-2 py-0.5 bg-white border border-slate-200 rounded text-[9px] hover:border-sky-400 hover:text-sky-600 transition cursor-pointer font-bold uppercase"
                            >
                              Preset: {cat}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                            Image URL
                          </label>
                          <input
                            id="meta-image-input"
                            type="text"
                            value={ogConfig.imageUrl}
                            onChange={(e) => setOgConfig({ ...ogConfig, imageUrl: e.target.value })}
                            placeholder="https://example.com/social-preview.jpg"
                            className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:border-sky-300 focus:outline-none font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                            Image Alt Description
                          </label>
                          <input
                            id="meta-imagealt-input"
                            type="text"
                            value={ogConfig.imageAlt}
                            onChange={(e) => setOgConfig({ ...ogConfig, imageAlt: e.target.value })}
                            placeholder="Product preview display dashboard"
                            className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:border-sky-300 focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Generative AI Social Preview Card Composer */}
                      <div className="mt-4 pt-4 border-t border-slate-200">
                        <AIImageGenerator
                          currentTitle={ogConfig.title}
                          currentDescription={ogConfig.description}
                          currentSiteName={ogConfig.siteName || schemaWebName || 'Brand'}
                          currentUrl={websiteUrl}
                          onImageGenerated={(dataUrl, imageAlt) => {
                            setOgConfig({
                              ...ogConfig,
                              imageUrl: dataUrl,
                              imageAlt: imageAlt
                            });
                          }}
                          uiLang={uiLang}
                        />
                      </div>

                      {/* Interactive Crop-to-Fit & Safe Zone Guide Overlay */}
                      <div className="mt-4 pt-4 border-t border-slate-200 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <Crop className="w-4.5 h-4.5 text-sky-600" />
                            <span className="text-xs font-bold text-slate-750 uppercase tracking-tight font-sans">
                              🖼️ 1200x630px Crop-To-Fit & Safe-Zone Guide
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-450 font-sans font-medium">
                            Ensures text & subjects don't get cut off when shared
                          </span>
                        </div>

                        {/* Outer Simulator Body */}
                        <div className="bg-white border border-slate-200 rounded-xl p-4.5 space-y-4 shadow-2xs">
                          {/* Top Controls: Aspect Ratio Buttons & Toggles */}
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
                            {/* Preset Buttons */}
                            <div className="space-y-1">
                              <span className="block text-[9px] font-bold text-slate-450 uppercase tracking-wider">
                                Choose Simulated Crop Aspect
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {[
                                  { label: 'Standard Meta (1200x630)', value: '1200x630' },
                                  { label: 'Widescreen (16:9)', value: '16:9' },
                                  { label: 'Standard (4:3)', value: '4:3' },
                                  { label: 'Square (1:1)', value: '1:1' }
                                ].map((item) => (
                                  <button
                                    key={item.value}
                                    type="button"
                                    onClick={() => setCropAspectPreset(item.value)}
                                    className={`px-2.5 py-1 rounded text-[10px] font-bold transition cursor-pointer ${
                                      cropAspectPreset === item.value
                                        ? 'bg-sky-650 text-white'
                                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                                    }`}
                                  >
                                    {item.label}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* View Options checkboxes */}
                            <div className="flex items-center gap-4">
                              <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-650 cursor-pointer select-none">
                                <input
                                  type="checkbox"
                                  checked={cropShowSafeZone}
                                  onChange={(e) => setCropShowSafeZone(e.target.checked)}
                                  className="w-3.5 h-3.5 text-sky-600 border-slate-300 rounded focus:ring-sky-505"
                                />
                                <span>Show Safe Area (80%)</span>
                              </label>

                              <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-650 cursor-pointer select-none">
                                <input
                                  type="checkbox"
                                  checked={cropShowGrid}
                                  onChange={(e) => setCropShowGrid(e.target.checked)}
                                  className="w-3.5 h-3.5 text-sky-600 border-slate-300 rounded focus:ring-sky-505"
                                />
                                <span>Show Thirds Grid</span>
                              </label>
                            </div>
                          </div>

                          {/* Scaled Render Stage Box */}
                          <div className="flex flex-col items-center justify-center py-2 bg-slate-900 rounded-xl overflow-hidden relative border border-slate-950 min-h-[190px] sm:min-h-[260px]">
                            {/* Adaptive Aspect Scaling container */}
                            <div
                              className="w-full max-w-[400px] sm:max-w-[480px] bg-slate-950 relative border border-slate-705 shadow-xl overflow-hidden transition-all duration-300"
                              style={{
                                aspectRatio:
                                  cropAspectPreset === '1200x630'
                                    ? '1.91 / 1'
                                    : cropAspectPreset === '16:9'
                                    ? '16 / 9'
                                    : cropAspectPreset === '4:3'
                                    ? '4 / 3'
                                    : '1 / 1'
                              }}
                            >
                              {ogConfig.imageUrl ? (
                                <img
                                  src={ogConfig.imageUrl}
                                  alt={ogConfig.imageAlt || 'social alignment preview'}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full"
                                  style={{
                                    objectFit: cropFitMode as any,
                                    objectPosition: `center ${cropFocalY}%`
                                  }}
                                />
                              ) : (
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-slate-500 bg-slate-950">
                                  <Image className="w-8 h-8 mb-2 text-slate-600 animate-pulse" />
                                  <span className="text-[11px] font-sans font-medium text-slate-400">
                                    No Image URL provided yet.
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setOgConfig({
                                        ...ogConfig,
                                        imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80',
                                        imageAlt: 'High-density premium developer network grid visualization'
                                      });
                                    }}
                                    className="mt-2.5 px-3 py-1 bg-sky-600 hover:bg-sky-700 text-white font-bold text-[9px] rounded-lg shadow transition cursor-pointer animate-bounce"
                                  >
                                    ⚡ Load High-Res Stock Demo Image
                                  </button>
                                </div>
                              )}

                              {/* Rule of Thirds Guide lines overlay */}
                              {cropShowGrid && ogConfig.imageUrl && (
                                <div className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3 bg-transparent">
                                  <div className="border-r border-b border-white/20"></div>
                                  <div className="border-r border-b border-white/20"></div>
                                  <div className="border-b border-white/20"></div>
                                  <div className="border-r border-b border-white/20"></div>
                                  <div className="border-r border-b border-white/20"></div>
                                  <div className="border-b border-white/20"></div>
                                  <div className="border-r border-white/20"></div>
                                  <div className="border-r border-white/20"></div>
                                  <div></div>
                                </div>
                              )}

                              {/* 80% Safe Area boundary box */}
                              {cropShowSafeZone && ogConfig.imageUrl && (
                                <div className="absolute inset-[10%] border-2 border-dashed border-amber-400/85 pointer-events-none rounded flex flex-col items-center justify-between p-1.5 bg-transparent">
                                  <span className="text-[8px] font-bold bg-amber-400/95 text-slate-905 px-1.5 py-0.5 rounded font-sans tracking-wide">
                                    TEXT & LOGO SAFE ZONE (80% boundary)
                                  </span>
                                  <span className="text-[7px] text-amber-200 bg-slate-950/70 px-1 py-0.5 rounded uppercase font-bold">
                                    Won't get cut off on feeds
                                  </span>
                                </div>
                              )}

                              {/* Corner status badges */}
                              {ogConfig.imageUrl && (
                                <div className="absolute top-2 left-2 bg-slate-900/85 px-1.5 py-0.5 rounded text-[8px] font-mono text-slate-200 border border-slate-700/50">
                                  {cropAspectPreset === '1200x630'
                                    ? '1.91:1 standard'
                                    : cropAspectPreset
                                  } aspect
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Positioning & Alignment Controls */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-xs">
                            {/* Focal Slide Control */}
                            <div className="space-y-1.5">
                              <div className="flex justify-between items-center bg-transparent">
                                <span className="font-bold text-slate-700 flex items-center gap-1">
                                  <Sliders className="w-3.5 h-3.5 text-sky-600" />
                                  <span>Focal Center Height: {cropFocalY}%</span>
                                </span>
                                <span className="text-[9px] text-slate-400 font-medium font-sans">CSS object-position</span>
                              </div>
                              <input
                                type="range"
                                min="0"
                                max="100"
                                value={cropFocalY}
                                onChange={(e) => setCropFocalY(Number(e.target.value))}
                                disabled={!ogConfig.imageUrl}
                                className="w-full accent-sky-605 h-1.5 bg-slate-100 rounded-lg cursor-pointer disabled:opacity-40"
                              />
                              <div className="flex justify-between text-[10px] text-slate-400 font-medium px-0.5">
                                <span>Top (0%)</span>
                                <span>Center</span>
                                <span>Bottom (100%)</span>
                              </div>
                            </div>

                            {/* Preset Sizing alignments */}
                            <div className="space-y-1.5">
                              <label className="font-bold text-slate-700 block">
                                Sizing & Quick Alignments
                              </label>
                              <div className="grid grid-cols-2 gap-2">
                                <div className="flex bg-slate-50 border border-slate-200 rounded-lg p-0.5">
                                  <button
                                    type="button"
                                    onClick={() => setCropFitMode('cover')}
                                    disabled={!ogConfig.imageUrl}
                                    className={`flex-1 py-1 text-[10px] font-bold rounded cursor-pointer disabled:opacity-40 transition-colors ${
                                      cropFitMode === 'cover'
                                        ? 'bg-white shadow-xs text-sky-700 font-bold'
                                        : 'text-slate-500'
                                    }`}
                                  >
                                    Cover (fill)
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setCropFitMode('contain')}
                                    disabled={!ogConfig.imageUrl}
                                    className={`flex-1 py-1 text-[10px] font-bold rounded cursor-pointer disabled:opacity-40 transition-colors ${
                                      cropFitMode === 'contain'
                                        ? 'bg-white shadow-xs text-sky-700 font-bold'
                                        : 'text-slate-500'
                                    }`}
                                  >
                                    Contain
                                  </button>
                                </div>

                                <div className="grid grid-cols-3 gap-1 bg-slate-50 border border-slate-200 rounded-lg p-0.5">
                                  <button
                                    type="button"
                                    onClick={() => setCropFocalY(0)}
                                    disabled={!ogConfig.imageUrl || cropFitMode === 'contain'}
                                    className="py-1 text-[9px] font-bold text-slate-500 hover:text-sky-600 hover:bg-white rounded transition cursor-pointer disabled:opacity-30"
                                    title="Align to Top"
                                  >
                                    Top
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setCropFocalY(50)}
                                    disabled={!ogConfig.imageUrl || cropFitMode === 'contain'}
                                    className="py-1 text-[9px] font-bold text-slate-500 hover:text-sky-600 hover:bg-white rounded transition cursor-pointer disabled:opacity-30"
                                    title="Align to Center"
                                  >
                                    Mid
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setCropFocalY(100)}
                                    disabled={!ogConfig.imageUrl || cropFitMode === 'contain'}
                                    className="py-1 text-[9px] font-bold text-slate-500 hover:text-sky-600 hover:bg-white rounded transition cursor-pointer disabled:opacity-30"
                                    title="Align to Bottom"
                                  >
                                    Btm
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* SEO Wisdom / Checklist info */}
                          <div className="bg-amber-50 border border-amber-100/80 rounded-lg p-3 text-[10.5px] text-amber-800 leading-normal font-sans">
                            <strong>💡 Web Developer Recommendation:</strong> When designing social banners, keep all critical logo items, texts, and subjects inside the dashed yellow <strong>Safe Area (80% box)</strong>. Standard social feeds (Facebook, LinkedIn, Slack, Telegram) mask crop-to-fit differently on active devices—keeping focal text centered avoids truncation!
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border border-slate-150 rounded-xl p-4 space-y-3.5">
                      <h5 className="text-xs font-bold text-slate-700 uppercase tracking-tight">
                        X (Twitter) Card Settings
                      </h5>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                            X Card Layout
                          </label>
                          <select
                            id="meta-twittercard-select"
                            value={ogConfig.twitterCard}
                            onChange={(e) => setOgConfig({ ...ogConfig, twitterCard: e.target.value })}
                            className="w-full border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-800 bg-white focus:border-sky-300 focus:outline-none"
                          >
                            <option value="summary">Summary (Small thumbnail)</option>
                            <option value="summary_large_image">Summary Large Image (Large banner)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                            X Handle for Site
                          </label>
                          <input
                            id="meta-twittersite-input"
                            type="text"
                            value={ogConfig.twitterSite}
                            onChange={(e) => setOgConfig({ ...ogConfig, twitterSite: e.target.value })}
                            placeholder="@tfsbd"
                            className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:border-sky-300 focus:outline-none font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                            X Handle for Creator
                          </label>
                          <input
                            id="meta-twittercreator-input"
                            type="text"
                            value={ogConfig.twitterCreator}
                            onChange={(e) => setOgConfig({ ...ogConfig, twitterCreator: e.target.value })}
                            placeholder="@karim_tfs"
                            className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:border-sky-300 focus:outline-none font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Social Simulator Preview Box */}
                    <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs bg-slate-50/50 p-4">
                      <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                          <Eye className="w-4 h-4 text-sky-500" />
                          <span>Social Feed Live Simulator</span>
                        </div>
                        <span className="text-[10px] bg-sky-50 text-sky-700 font-bold px-2 py-0.5 rounded-full">
                          Computed Real-Time
                        </span>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {/* Twitter simulated Card */}
                        <div className="bg-slate-900 text-white rounded-xl p-3.5 text-xs font-sans space-y-2 border border-slate-800">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center font-bold text-[8px]">X</div>
                            <div>
                              <div className="font-semibold text-[11px] leading-tight flex items-center gap-1 text-slate-100">
                                {ogConfig.siteName || 'Website'} <span className="text-slate-500 text-[10px] font-normal">{ogConfig.twitterSite || '@tfsbd'}</span>
                              </div>
                              <div className="text-[10px] text-slate-500">Sponsored</div>
                            </div>
                          </div>
                          
                          <p className="text-slate-200 text-[11px] leading-snug">
                            Check out our newly updated resources and features! {ogConfig.description.substring(0, 80)}...
                          </p>

                          <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950 hover:bg-slate-900 transition duration-150">
                            {ogConfig.imageUrl ? (
                              <img
                                src={ogConfig.imageUrl}
                                alt={ogConfig.imageAlt || 'social preview'}
                                className={`w-full object-cover ${ogConfig.twitterCard === 'summary_large_image' ? 'h-32' : 'h-24'}`}
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-full h-24 bg-slate-800 flex items-center justify-center text-slate-500 italic">No image provided</div>
                            )}
                            <div className="p-2.5 space-y-0.5 border-t border-slate-800">
                              <span className="text-[10px] uppercase tracking-wider text-slate-500 block">
                                {websiteUrl.replace(/^https?:\/\//i, '')}
                              </span>
                              <h5 className="font-semibold text-slate-200 leading-tight">
                                {ogConfig.title || 'Untitled Page'}
                              </h5>
                              <p className="text-slate-400 text-[10px] line-clamp-1 leading-normal">
                                {ogConfig.description || 'No description supplied.'}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Facebook simulated Card */}
                        <div className="bg-white text-slate-800 rounded-xl p-3.5 text-xs font-sans space-y-2 border border-slate-200 shadow-xs">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-[10px]">f</div>
                            <div>
                              <div className="font-bold text-[11px] leading-tight text-slate-900 font-sans">
                                {ogConfig.siteName || 'Website'}
                              </div>
                              <div className="text-[10px] text-slate-500 flex items-center gap-1">
                                Just now · <span className="text-xs">🌐</span>
                              </div>
                            </div>
                          </div>

                          <p className="text-slate-700 text-[11px] leading-snug">
                            We're highly active online! Launch configurations now.
                          </p>

                          <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50 hover:bg-slate-100 transition duration-150">
                            {ogConfig.imageUrl ? (
                              <img
                                src={ogConfig.imageUrl}
                                alt={ogConfig.imageAlt || 'social preview'}
                                className="w-full h-32 object-cover"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-full h-32 bg-slate-200 flex items-center justify-center text-slate-400 italic font-sans">No image provided</div>
                            )}
                            <div className="p-3 bg-slate-100 border-t border-slate-200">
                              <span className="text-[9px] uppercase tracking-wider text-slate-500 block">
                                {websiteUrl.replace(/^https?:\/\//i, '')}
                              </span>
                              <h5 className="font-bold text-slate-800 text-[11px] mt-0.5 line-clamp-1">
                                {ogConfig.title || 'Untitled Page'}
                              </h5>
                              <p className="text-slate-600 text-[10px] line-clamp-2 mt-0.5 leading-snug">
                                {ogConfig.description || 'No description supplied.'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Google Search Engine Result Page (SERP) Live Preview */}
                      <div className="mt-4 pt-4 border-t border-slate-150 space-y-3">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                          <Search className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                          <span>Google Search Engine Result Page (SERP) Snippet Preview</span>
                        </div>
                        
                        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs max-w-full font-sans transition-all hover:shadow-sm">
                          <div className="flex items-center gap-2 mb-1.5">
                            <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200 text-[#1a0dab] shrink-0">
                              <Globe className="w-3.5 h-3.5 text-slate-400" />
                            </div>
                            <div className="flex flex-col leading-tight min-w-0">
                              <span className="font-sans text-xs font-semibold text-[#202124] truncate">
                                {ogConfig.siteName || 'Sonddwip Oceanography'}
                              </span>
                              <span className="text-[10px] sm:text-[11px] text-slate-500 truncate font-mono">
                                {(() => {
                                  const formattedBaseUrl = websiteUrl.endsWith('/') ? websiteUrl.slice(0, -1) : websiteUrl;
                                  let pageUrl = ogConfig.url;
                                  if (!pageUrl.startsWith('http')) {
                                    pageUrl = `${formattedBaseUrl}${pageUrl.startsWith('/') ? '' : '/'}${pageUrl}`;
                                  }
                                  return pageUrl;
                                })()}
                              </span>
                            </div>
                          </div>
                          
                          <div className="space-y-1">
                            <h4 className="text-[18px] sm:text-[20px] leading-snug text-[#1a0dab] font-serif font-normal hover:underline hover:text-indigo-800 cursor-pointer select-none">
                              {ogConfig.title.length > 60 ? `${ogConfig.title.substring(0, 57)}...` : ogConfig.title || 'Untitled Page'}
                            </h4>
                            <p className="text-xs sm:text-sm text-[#4d5156] leading-relaxed max-w-[650px] font-sans break-words whitespace-pre-wrap">
                              {ogConfig.description.length > 155 ? `${ogConfig.description.substring(0, 152)}...` : ogConfig.description || 'Provide a clear description above to view how this page would appear simulated directly inside a real Google Search results page snippet.'}
                            </p>
                          </div>
                          
                          {/* Character metrics helper */}
                          <div className="flex flex-wrap items-center gap-2.5 mt-3 pt-3 border-t border-slate-100 text-[10px] text-slate-400">
                            <div>
                              Title Status:{' '}
                              {ogConfig.title.length === 0 ? (
                                <span className="text-red-500 font-bold">Empty</span>
                              ) : ogConfig.title.length > 60 ? (
                                <span className="text-amber-500 font-bold">Truncated (Over 60 limit: {ogConfig.title.length} chars)</span>
                              ) : (
                                <span className="text-emerald-500 font-bold">Perfect length ({ogConfig.title.length} chars)</span>
                              )}
                            </div>
                            <div className="w-1 h-1 rounded-full bg-slate-200" />
                            <div>
                              Snippet Status:{' '}
                              {ogConfig.description.length === 0 ? (
                                <span className="text-red-500 font-bold">Missing</span>
                              ) : ogConfig.description.length > 155 ? (
                                <span className="text-amber-500 font-bold">Truncated (Over 155 limit: {ogConfig.description.length} chars)</span>
                              ) : ogConfig.description.length < 40 ? (
                                <span className="text-amber-500 font-bold">Too short ({ogConfig.description.length} chars)</span>
                              ) : (
                                <span className="text-emerald-500 font-bold">Perfect length ({ogConfig.description.length} chars)</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 🚀 Social sharing network integrator */}
                      <div className="border border-slate-200 rounded-xl p-4.5 bg-white shadow-xs space-y-6 mt-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                          <div className="flex items-center gap-2">
                            <Share2 className="w-5 h-5 text-indigo-600 animate-pulse" />
                            <span className="font-bold text-slate-800 text-xs sm:text-sm uppercase tracking-wide font-sans">
                              🚀 Social Sharing Network Integrators & Composers
                            </span>
                          </div>
                          <span className="text-[10px] bg-indigo-50 text-indigo-700 font-mono font-bold px-2.5 py-1 rounded-full">
                            FB, LinkedIn, X, Insta & WhatsApp Support
                          </span>
                        </div>

                        {/* Compose Message Box */}
                        <div className="space-y-2">
                          <label className="block text-xs font-bold text-slate-700 font-sans flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5 text-indigo-505" />
                            <span>Draft Custom Post Message:</span>
                          </label>
                          <textarea
                            value={socialComposeMessage}
                            onChange={(e) => setSocialComposeMessage(e.target.value)}
                            rows={3}
                            className="w-full text-xs font-sans p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-700 leading-relaxed"
                            placeholder="Type a creative post update to share along with your generated meta tags..."
                          />
                          <p className="text-[10px] text-slate-400 font-sans leading-normal">
                            This message is dynamically integrated into the custom post URLs generated for standard social feeds below.
                          </p>
                        </div>

                        {/* Social Link Generators */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-tight font-sans">
                            Instant Launch & Share Integrators
                          </h4>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                            {/* X Twitter */}
                            <button
                              type="button"
                              onClick={() => {
                                const tweetText = `${socialComposeMessage}\n\nTitle: ${ogConfig.title}\nDesc: ${ogConfig.description}\n`;
                                const shareUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(websiteUrl)}`;
                                window.open(shareUrl, '_blank', 'noopener,noreferrer');
                              }}
                              className="w-full py-2.5 px-3 bg-black hover:bg-slate-900 text-white font-bold text-[11px] rounded-lg transition-all flex items-center justify-between shadow-2xs hover:shadow-xs group cursor-pointer"
                            >
                              <span className="flex items-center gap-2">
                                <Twitter className="w-3.5 h-3.5 text-white fill-current" />
                                <span>Share on X (Twitter)</span>
                              </span>
                              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
                            </button>

                            {/* Facebook */}
                            <button
                              type="button"
                              onClick={() => {
                                const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(websiteUrl)}`;
                                window.open(shareUrl, '_blank', 'noopener,noreferrer');
                              }}
                              className="w-full py-2.5 px-3 bg-[#1877F2] hover:bg-[#1565C0] text-white font-bold text-[11px] rounded-lg transition-all flex items-center justify-between shadow-2xs hover:shadow-xs group cursor-pointer"
                            >
                              <span className="flex items-center gap-2">
                                <Facebook className="w-3.5 h-3.5 text-white fill-current" />
                                <span>Share on Facebook</span>
                              </span>
                              <ExternalLink className="w-3.5 h-3.5 text-indigo-100 group-hover:text-white transition-colors animate-pulse" />
                            </button>

                            {/* LinkedIn */}
                            <button
                              type="button"
                              onClick={() => {
                                const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(websiteUrl)}`;
                                window.open(shareUrl, '_blank', 'noopener,noreferrer');
                              }}
                              className="w-full py-2.5 px-3 bg-[#0077B5] hover:bg-[#005B8C] text-white font-bold text-[11px] rounded-lg transition-all flex items-center justify-between shadow-2xs hover:shadow-xs group cursor-pointer"
                            >
                              <span className="flex items-center gap-2">
                                <Linkedin className="w-3.5 h-3.5 text-white fill-current" />
                                <span>Share on LinkedIn</span>
                              </span>
                              <ExternalLink className="w-3.5 h-3.5 text-blue-100 group-hover:text-white transition-colors" />
                            </button>

                            {/* WhatsApp */}
                            <button
                              type="button"
                              onClick={() => {
                                const formatText = `*${ogConfig.title}*\n${ogConfig.description}\n\n${socialComposeMessage}\n👉 ${websiteUrl}`;
                                const shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(formatText)}`;
                                window.open(shareUrl, '_blank', 'noopener,noreferrer');
                              }}
                              className="w-full py-2.5 px-3 bg-[#25D366] hover:bg-[#1EBE57] text-white font-bold text-[11px] rounded-lg transition-all flex items-center justify-between shadow-2xs hover:shadow-xs group cursor-pointer"
                            >
                              <span className="flex items-center gap-2">
                                <Send className="w-3.5 h-3.5 text-white" />
                                <span>Send to WhatsApp</span>
                              </span>
                              <ExternalLink className="w-3.5 h-3.5 text-emerald-100 group-hover:text-white transition-colors" />
                            </button>

                            {/* Telegram */}
                            <button
                              type="button"
                              onClick={() => {
                                const formatText = `${socialComposeMessage}\n\n${ogConfig.title}\n${ogConfig.description}`;
                                const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(websiteUrl)}&text=${encodeURIComponent(formatText)}`;
                                window.open(shareUrl, '_blank', 'noopener,noreferrer');
                              }}
                              className="w-full py-2.5 px-3 bg-[#0088cc] hover:bg-[#0073ab] text-white font-bold text-[11px] rounded-lg transition-all flex items-center justify-between shadow-2xs hover:shadow-xs group cursor-pointer"
                            >
                              <span className="flex items-center gap-2">
                                <Send className="w-3.5 h-3.5 text-white" />
                                <span>Share on Telegram</span>
                              </span>
                              <ExternalLink className="w-3.5 h-3.5 text-sky-100 group-hover:text-white transition-colors" />
                            </button>

                            {/* Copy Full Package URL */}
                            <button
                              type="button"
                              onClick={() => {
                                const fullUrl = `${websiteUrl}${ogConfig.url}`;
                                navigator.clipboard.writeText(fullUrl);
                                setCopiedShareLink(fullUrl);
                                setTimeout(() => setCopiedShareLink(''), 2000);
                              }}
                              className="w-full py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px] rounded-lg transition-all flex items-center justify-between border border-slate-200 cursor-pointer"
                            >
                              <span className="flex items-center gap-2">
                                <Copy className="w-3.5 h-3.5 text-slate-500" />
                                <span>{copiedShareLink ? 'Copied Share Link!' : 'Copy Direct Share Link'}</span>
                              </span>
                              <Check className={`w-3.5 h-3.5 text-emerald-600 transition-opacity ${copiedShareLink ? 'opacity-100' : 'opacity-0'}`} />
                            </button>
                          </div>
                        </div>

                        {/* Interactive Instagram Feed & Story Simulator & Guidelines */}
                        <div className="pt-4 border-t border-slate-200 space-y-4">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wide font-sans">
                              <Instagram className="w-4 h-4 text-pink-600 animate-pulse" />
                              <span>📸 Instagram Feed & Story Visual Simulator</span>
                            </h4>
                            <span className="text-[9.5px] text-slate-450 font-sans font-semibold">
                              Simulates layout aspect matches for Instagram shares
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5.5">
                            {/* Feed Simulator (1:1 format) */}
                            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs font-sans max-w-[340px] mx-auto w-full">
                              <div className="p-3 border-b border-slate-100 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 p-0.5">
                                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-bold text-[9px] text-slate-800 font-mono">TFS</div>
                                  </div>
                                  <div>
                                    <div className="text-[11px] font-bold text-slate-800 leading-none">tfsbd_official</div>
                                    <span className="text-[8px] text-slate-400">Dhaka, Bangladesh</span>
                                  </div>
                                </div>
                                <span className="text-slate-400 text-xs font-bold font-serif -mt-1 cursor-pointer">•••</span>
                              </div>

                              {/* Instagram Post Image box (forced exactly 1:1 square ratio) */}
                              <div className="w-full aspect-square bg-slate-950 relative overflow-hidden group">
                                {ogConfig.imageUrl ? (
                                  <img
                                    src={ogConfig.imageUrl}
                                    alt="Instagram mockup preview"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-slate-600 font-sans text-xs">
                                    <Instagram className="w-8 h-8 mb-2 text-slate-700 animate-pulse" />
                                    <span>No Image available. Provide an OG Image URL above!</span>
                                  </div>
                                )}

                                {/* Floating Double Tap Like Animation trigger */}
                                {instaHeartPop && (
                                  <div className="absolute inset-0 m-auto w-16 h-16 flex items-center justify-center pointer-events-none text-5xl drop-shadow-lg z-20">
                                    ❤️
                                  </div>
                                )}
                              </div>

                              {/* Like / Share Controls */}
                              <div className="p-3 space-y-2">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setInstaLiked(!instaLiked);
                                        if (!instaLiked) {
                                          setInstaHeartPop(true);
                                          setTimeout(() => setInstaHeartPop(false), 900);
                                        }
                                      }}
                                      className="transition cursor-pointer text-base hover:scale-115 active:scale-95 duration-100"
                                    >
                                      {instaLiked ? '❤️' : '🤍'}
                                    </button>
                                    <span className="text-base cursor-pointer">💬</span>
                                    <span className="text-base cursor-pointer">🛩️</span>
                                  </div>
                                  <span className="text-base cursor-pointer">🔖</span>
                                </div>

                                <div className="text-[10.5px] font-bold text-slate-800">
                                  {instaLiked ? '129 likes' : '128 likes'}
                                </div>

                                <div className="text-[10.5px] leading-relaxed text-slate-700">
                                  <span className="font-bold text-slate-800 mr-1.5">tfsbd_official</span>
                                  {socialComposeMessage}{' '}
                                  <span className="text-sky-655 font-semibold hover:underline cursor-pointer block mt-1">
                                    #{ogConfig.siteName ? ogConfig.siteName.replace(/\s+/g, '') : 'TFSBD'} #SEO #WebOptimization
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Instagram Story Simulator (9:16 format with link tag sticker!) */}
                            <div className="bg-slate-900 border border-slate-950 rounded-xl overflow-hidden shadow-2xs font-sans max-w-[210px] mx-auto w-full relative aspect-[9/16] text-white">
                              {/* Background Blurred/Scaled Image */}
                              {ogConfig.imageUrl ? (
                                <div className="absolute inset-0">
                                  <img
                                    src={ogConfig.imageUrl}
                                    alt="Instagram Story Blurred Bg"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover filter blur-md scale-110 opacity-60"
                                  />
                                  <div className="absolute inset-0 bg-slate-950/40" />
                                </div>
                              ) : (
                                <div className="absolute inset-0 bg-gradient-to-tr from-[#833ab4] via-[#fd1d1d] to-[#fcb045] opacity-80" />
                              )}

                              {/* Story Header */}
                              <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                                <div className="flex items-center gap-1.5 font-sans">
                                  <div className="w-5 h-5 rounded-full bg-slate-200 border border-white flex items-center justify-center font-bold text-[8px] text-slate-800">
                                    T
                                  </div>
                                  <span className="text-[9px] font-bold">tfsbd_official</span>
                                  <span className="text-[8px] text-slate-400">12h</span>
                                </div>
                                <span className="text-[8px] tracking-widest font-bold">•••</span>
                              </div>

                              {/* Layered Interactive Content Box */}
                              <div className="absolute inset-x-3 inset-y-12 flex flex-col items-center justify-between z-10 py-4">
                                <div className="w-full bg-slate-950/80 p-2.5 rounded-lg border border-slate-700/40 space-y-1.5 mt-8 shadow-md">
                                  {ogConfig.imageUrl && (
                                    <img
                                      src={ogConfig.imageUrl}
                                      alt="Story Content Banner"
                                      referrerPolicy="no-referrer"
                                      className="w-full h-20 object-cover rounded"
                                    />
                                  )}
                                  <h5 className="text-[9.5px] font-bold leading-tight line-clamp-2 text-slate-105 uppercase tracking-tight">
                                    {ogConfig.title || 'Live Optimization Done'}
                                  </h5>
                                  <p className="text-[8px] text-slate-400 line-clamp-2 leading-relaxed">
                                    {ogConfig.description || 'Pre-complianced SEO files generated successfully.'}
                                  </p>
                                </div>

                                {/* Dynamic Instagram Link sticker */}
                                <div className="animate-bounce hover:scale-105 duration-200 cursor-pointer">
                                  <a
                                    href={websiteUrl}
                                    target="_blank"
                                    referrerPolicy="no-referrer"
                                    className="px-3.5 py-1.5 bg-white text-sky-650 rounded-full text-[9px] font-extrabold flex items-center gap-1 shadow-lg text-slate-800 select-none border border-slate-200"
                                  >
                                    <span>🔗</span>
                                    <span className="font-mono uppercase tracking-wide truncate max-w-[80px]">
                                      {websiteUrl.replace(/^https?:\/\/(www\.)?/i, '')}
                                    </span>
                                  </a>
                                </div>

                                <div className="text-[8px] bg-black/45 px-2 py-1 rounded text-slate-300">
                                  Swipe up to visit site
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Validator Links */}
                          <div className="pt-4 border-t border-slate-100">
                            <h5 className="text-[10px] font-bold text-slate-450 uppercase mb-2">
                              📢 Official Meta Verification tools (Pre-loaded links)
                            </h5>
                            <div className="flex flex-wrap gap-2 text-xs">
                              <a
                                href={`https://developers.facebook.com/tools/debug/?q=${encodeURIComponent(websiteUrl)}`}
                                target="_blank"
                                referrerPolicy="no-referrer"
                                className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-[10px] rounded-md border border-slate-200 flex items-center gap-1 transition-all cursor-pointer"
                              >
                                <ExternalLink className="w-3 h-3 text-[#1877f2]" />
                                <span>Facebook Debugger API</span>
                              </a>
                              <a
                                href={`https://www.linkedin.com/post-inspector/inspect/${encodeURIComponent(websiteUrl)}`}
                                target="_blank"
                                referrerPolicy="no-referrer"
                                className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-[10px] rounded-md border border-slate-200 flex items-center gap-1 transition-all cursor-pointer"
                              >
                                <ExternalLink className="w-3 h-3 text-[#0077b5]" />
                                <span>LinkedIn Inspector tool</span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* JSON-LD Structured Data (Schema.org) Section */}
                      <div className="mt-6 pt-6 border-t border-slate-150 space-y-4">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                          <FileJson className="w-4 h-4 text-indigo-500" />
                          <span>Structured Data Schema Generator (JSON-LD Organization & Website)</span>
                        </div>

                        <p className="text-xs text-slate-500 leading-relaxed">
                          Structured data helps Google understand your content and enables rich snippets in search results. Generate <strong>Organization</strong> and <strong>WebSite</strong> schemas standardly injected inside your page HTML header.
                        </p>

                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                          {/* Inputs Panel */}
                          <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-3.5">
                            {/* Organization Schema Toggle & Inputs */}
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 cursor-pointer select-none">
                                  <input
                                    type="checkbox"
                                    checked={enableOrgSchema}
                                    onChange={(e) => setEnableOrgSchema(e.target.checked)}
                                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 cursor-pointer"
                                  />
                                  <span className="text-xs font-bold text-slate-700 font-sans">Enable Organization Schema</span>
                                </label>
                                <span className="text-[10px] bg-indigo-50 text-indigo-700 font-semibold px-1.5 py-0.25 rounded font-mono">@Organization</span>
                              </div>

                              {enableOrgSchema && (
                                <div className="pl-4 space-y-3 border-l border-slate-200">
                                  <div>
                                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5 font-sans">Org Name</label>
                                    <input
                                      type="text"
                                      value={schemaOrgName}
                                      onChange={(e) => setSchemaOrgName(e.target.value)}
                                      placeholder="e.g. TFS Bangladesh"
                                      className="w-full border border-slate-200 rounded px-2.5 py-1 text-xs text-slate-800 focus:border-indigo-450 focus:outline-none"
                                    />
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <div>
                                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5 font-sans">Logo URL</label>
                                      <input
                                        type="text"
                                        value={schemaLogoUrl}
                                        onChange={(e) => setSchemaLogoUrl(e.target.value)}
                                        placeholder="https://example.com/logo.png"
                                        className="w-full border border-slate-205 rounded px-2.5 py-1 text-xs text-slate-800 font-mono focus:border-indigo-400 focus:outline-none"
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5 font-sans">Support Phone</label>
                                      <input
                                        type="text"
                                        value={schemaPhone}
                                        onChange={(e) => setSchemaPhone(e.target.value)}
                                        placeholder="e.g. +8801700000000"
                                        className="w-full border border-slate-205 rounded px-2.5 py-1 text-xs text-slate-800 font-mono focus:border-indigo-400 focus:outline-none"
                                      />
                                    </div>
                                  </div>
                                  <div>
                                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5 font-sans">Social Profiles (sameAs - comma separated)</label>
                                    <input
                                      type="text"
                                      value={schemaSocials}
                                      onChange={(e) => setSchemaSocials(e.target.value)}
                                      placeholder="https://twitter.com/brand, https://facebook.com/brand"
                                      className="w-full border border-slate-205 rounded px-2.5 py-1 text-xs text-slate-800 font-mono focus:border-indigo-400 focus:outline-none"
                                    />
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Website Schema Toggle & Inputs */}
                            <div className="space-y-3 pt-3.5 border-t border-slate-200/60">
                              <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 cursor-pointer select-none">
                                  <input
                                    type="checkbox"
                                    checked={enableWebSchema}
                                    onChange={(e) => setEnableWebSchema(e.target.checked)}
                                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 cursor-pointer"
                                  />
                                  <span className="text-xs font-bold text-slate-700 font-sans">Enable Website Schema</span>
                                </label>
                                <span className="text-[10px] bg-sky-50 text-sky-700 font-semibold px-1.5 py-0.25 rounded font-mono">@WebSite</span>
                              </div>

                              {enableWebSchema && (
                                <div className="pl-4 space-y-3 border-l border-slate-200">
                                  <div>
                                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5 font-sans">Website Display Name</label>
                                    <input
                                      type="text"
                                      value={schemaWebName}
                                      onChange={(e) => setSchemaWebName(e.target.value)}
                                      placeholder="e.g. TFS Bangladesh"
                                      className="w-full border border-slate-205 rounded px-2.5 py-1 text-xs text-slate-800 focus:border-indigo-400 focus:outline-none"
                                    />
                                  </div>
                                  <div className="flex items-center gap-4 py-1">
                                    <label className="flex items-center gap-2 cursor-pointer select-none">
                                      <input
                                        type="checkbox"
                                        checked={schemaSitelinksSearch}
                                        onChange={(e) => setSchemaSitelinksSearch(e.target.checked)}
                                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-3 w-3 cursor-pointer"
                                      />
                                      <span className="text-[11px] text-slate-600 font-medium font-sans">Include Google Sitelinks Search Box support</span>
                                    </label>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Code Output Preview Panel */}
                          <div className="flex flex-col border border-slate-200 rounded-xl overflow-hidden bg-slate-900 shadow-inner">
                            <div className="flex items-center justify-between px-3.5 py-2 px-3 bg-slate-950 border-b border-slate-800">
                              <span className="text-[10px] font-mono font-bold text-indigo-300 tracking-wide uppercase flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
                                Header Injection Code
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  if (!generatedJsonLd) return;
                                  navigator.clipboard.writeText(generatedJsonLd);
                                  setSchemaCopied(true);
                                  setTimeout(() => setSchemaCopied(false), 2000);
                                }}
                                disabled={!generatedJsonLd}
                                className={`px-2.5 py-1 text-[10px] font-semibold rounded-md transition-all flex items-center gap-1 cursor-pointer select-none ${
                                  schemaCopied 
                                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                                    : 'bg-indigo-600 hover:bg-indigo-500 text-white disabled:bg-slate-800 disabled:text-slate-600'
                                }`}
                              >
                                {schemaCopied ? (
                                  <>
                                    <Check className="w-3" />
                                    <span>Copied!</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 shadow-xs" />
                                    <span>Copy Schema</span>
                                  </>
                                )}
                              </button>
                            </div>

                            <div className="p-3.5 flex-1 max-h-[320px] overflow-auto scrollbar-thin font-mono text-[11px] text-slate-300 leading-normal whitespace-pre min-h-[180px]">
                              {generatedJsonLd ? (
                                <code className="text-amber-100 block break-all whitespace-pre-wrap">
                                  {generatedJsonLd}
                                </code>
                              ) : (
                                <div className="text-slate-500 italic h-full flex items-center justify-center font-sans">
                                  Enable at least one Schema above to generate output JSON-LD.
                                </div>
                              )}
                            </div>
                            
                            <div className="px-3.5 py-1.5 bg-slate-950/60 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500 font-sans">
                              <span>Standard: Schema.org v24+</span>
                              {generatedJsonLd && (
                                <span className="font-mono text-amber-500">{generatedJsonLd.length} B</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* HTML File Injector & Downloader Workspace */}
                    <div className="mt-8 pt-8 border-t border-slate-200 space-y-5">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center border border-emerald-100 shrink-0">
                          <FileCode2 className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
                            index.html Header Injector & Downloader
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            Upload your website's <code>index.html</code> file to instantly parse and populate metadata, or use our optimized default starter template. Our compiler automatically injects your latest configurations and structured JSON-LD into the HTML output before packaging for download.
                          </p>
                        </div>
                      </div>

                      {/* Notification Alerts */}
                      {htmlNotification && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`p-3.5 rounded-xl border flex items-start gap-2.5 text-xs transition-all ${
                            htmlNotification.type === 'success'
                              ? 'bg-emerald-50 border-emerald-150 text-emerald-800 animate-fade-in'
                              : htmlNotification.type === 'error'
                              ? 'bg-rose-50 border-rose-150 text-rose-800'
                              : 'bg-indigo-50 border-indigo-150 text-indigo-800'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                          <div className="flex-1">
                            <span className="font-semibold capitalize">{htmlNotification.type}:</span> {htmlNotification.message}
                          </div>
                          <button
                            type="button"
                            onClick={() => setHtmlNotification(null)}
                            className="text-slate-400 hover:text-slate-600 font-bold text-xs"
                          >
                            ×
                          </button>
                        </motion.div>
                      )}

                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                        {/* 1. INPUT SOURCE CONTAINER */}
                        <div className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 mb-4 font-sans">
                              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                                <span className="w-4 h-4 rounded bg-slate-100 flex items-center justify-center text-[10px] text-slate-500 font-bold">1</span>
                                Source HTML Document
                              </span>

                              {/* Toggle option for pasting raw HTML code */}
                              <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-150">
                                <button
                                  type="button"
                                  onClick={() => setUserPasteMode(false)}
                                  className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition ${
                                    !userPasteMode 
                                      ? 'bg-white text-slate-700 shadow-xs' 
                                      : 'text-slate-500 hover:text-slate-800'
                                  }`}
                                >
                                  Upload index.html
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setUserPasteMode(true)}
                                  className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition ${
                                    userPasteMode 
                                      ? 'bg-white text-slate-700 shadow-xs' 
                                      : 'text-slate-500 hover:text-slate-800'
                                  }`}
                                >
                                  Paste Code
                                </button>
                              </div>
                            </div>

                            {/* DRAG-AND-DROP UPLOAD ZONE */}
                            {!userPasteMode ? (
                              <div
                                onDragOver={(e) => {
                                  e.preventDefault();
                                  setIsDragOver(true);
                                }}
                                onDragLeave={() => setIsDragOver(false)}
                                onDrop={(e) => {
                                  e.preventDefault();
                                  setIsDragOver(false);
                                  const file = e.dataTransfer.files?.[0];
                                  if (file) {
                                    const reader = new FileReader();
                                    reader.onload = (event) => {
                                      const text = event.target?.result as string;
                                      parseHtmlAndAutoFill(text, file.name);
                                    };
                                    reader.readAsText(file);
                                  }
                                }}
                                className={`border-2 border-dashed rounded-2xl p-6 text-center transition flex flex-col items-center justify-center min-h-[140px] cursor-pointer ${
                                  isDragOver
                                    ? 'border-indigo-500 bg-indigo-50/50'
                                    : 'border-slate-200 hover:border-indigo-400 hover:bg-slate-50/30'
                                }`}
                                onClick={() => {
                                  document.getElementById('html-file-picker2')?.click();
                                }}
                              >
                                <input
                                  id="html-file-picker2"
                                  type="file"
                                  accept=".html,text/html"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      const reader = new FileReader();
                                      reader.onload = (ev) => {
                                        const text = ev.target?.result as string;
                                        parseHtmlAndAutoFill(text, file.name);
                                      };
                                      reader.readAsText(file);
                                    }
                                  }}
                                />
                                <Upload className="w-7 h-7 text-indigo-500 animate-bounce mb-2 shrink-0" />
                                <span className="block text-xs font-bold text-slate-700">
                                  Drag & Drop your index.html here
                                </span>
                                <span className="block text-[10px] text-slate-400 mt-1">
                                  or click to browse local files (Auto-extracts properties)
                                </span>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <label className="block text-[10px] font-bold text-slate-500 uppercase">
                                  Paste Custom raw HTML code
                                </label>
                                <textarea
                                  value={uploadedHtmlContent}
                                  onChange={(e) => parseHtmlAndAutoFill(e.target.value)}
                                  rows={6}
                                  placeholder="<!DOCTYPE html> ..."
                                  className="w-full bg-slate-900 text-slate-105 p-2.5 rounded-xl border border-slate-750 font-mono text-[10px]"
                                />
                              </div>
                            )}

                            {/* Loaded file indicator panel */}
                            <div className="mt-4 flex items-center justify-between p-3 bg-slate-50 border border-slate-150 rounded-xl text-xs font-sans">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <FileCode className="w-5 h-5 text-indigo-600 shrink-0" />
                                <div className="min-w-0">
                                  <div className="font-bold text-slate-700 truncate font-mono">
                                    {uploadedFileName}
                                  </div>
                                  <div className="text-[10px] text-slate-400 font-mono">
                                    Size: {uploadedHtmlContent.length} bytes
                                  </div>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setUploadedHtmlContent(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TFS Bangladesh - Modern Web Application Workspace</title>
</head>
<body>
  <main id="app">
    <h1>Welcome to TFS Bangladesh</h1>
    <p>This is a high-performance web workspace built to optimize sitemaps, robots crawl protocols, and rich metadata embeds.</p>
  </main>
</body>
</html>`);
                                  setUploadedFileName('index.html');
                                  setHtmlNotification({
                                    type: 'info',
                                    message: 'Restored default starter HTML layout. Populate values or load custom file.'
                                  });
                                  setTimeout(() => setHtmlNotification(null), 4000);
                                }}
                                className="text-slate-400 hover:text-red-500 font-bold transition-colors uppercase text-[9px] border hover:border-red-200 px-2.5 py-1 rounded bg-white shadow-xs"
                              >
                                Restore Default
                              </button>
                            </div>
                          </div>

                          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2.5 text-[10px] text-slate-400 font-sans">
                            <Info className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>Uploading a file extracts current properties automatically. They back-populate the editor inputs immediately!</span>
                          </div>
                        </div>

                        {/* 2. AUTO INJECTION & COMPILER OUTRIGGER */}
                        <div className="p-4 bg-slate-900 text-white border border-slate-950 rounded-2xl flex flex-col justify-between">
                          <div>
                            <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5 pb-3.5 border-b border-slate-800 mb-4 font-sans">
                              <span className="w-4 h-4 rounded bg-slate-850 flex items-center justify-center text-[10px] text-indigo-400 font-bold">2</span>
                              Compile Preview & Final Tag Injection
                            </span>

                            <div className="space-y-3 font-sans">
                              <p className="text-[11px] text-slate-400 leading-relaxed">
                                Ready to integrate? Click compile down below. The code optimizer will automatically insert the latest metadata within the <code>&lt;head&gt;</code> element:
                              </p>

                              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono font-medium text-slate-300">
                                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0" />
                                  <span className="truncate" title={ogConfig.title}>Title: {ogConfig.title || 'index.html'}</span>
                                </div>
                                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full shrink-0 animate-pulse" />
                                  <span className="truncate">Type: {ogConfig.type}</span>
                                </div>
                                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full shrink-0" />
                                  <span className="truncate">Sitemap URL Link</span>
                                </div>
                                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 flex items-center gap-1.5 text-sky-300">
                                  <span className="w-1.5 h-1.5 bg-sky-450 rounded-full shrink-0 animate-pulse" />
                                  <span className="truncate flex-1">JSON-LD support: {generatedJsonLd ? "Yes" : "No"}</span>
                                </div>
                              </div>

                              <div className="p-3 bg-indigo-950/45 border border-indigo-900/60 rounded-xl space-y-1 text-[10px] text-indigo-200">
                                <span className="font-bold flex items-center gap-1 uppercase tracking-wide">
                                  <Shield className="w-3.5 h-3.5 text-indigo-400" />
                                  Zero Duplicate Protection
                                </span>
                                <p className="leading-snug text-indigo-300/90">
                                  Pre-existing meta descriptions, keywords, Facebook Open Graph, card layers and older Structured scripts are standardly removed before injection. This ensures a pristine file layout.
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="mt-6 pt-4 border-t border-slate-800 font-sans">
                            {/* DOWNLOAD TRIGGER BUTTON */}
                            <button
                              type="button"
                              onClick={compileAndDownloadInjectedHtml}
                              className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 active:translate-y-0.5 transition-all text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
                            >
                              <Download className="w-4 h-4 shrink-0 animate-bounce" />
                              <span>Inject Tags & Download {uploadedFileName}</span>
                            </button>
                            <span className="block text-[9px] text-center text-slate-500 mt-2">
                              Compiles, injects, and exports the modified static HTML file instantly.
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'pseo' && (
                  <motion.div
                    key="pseo-tab"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-6"
                  >
                    {/* Simulated Browser Frame exactly as per attached image 2 */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden font-sans">
                      {/* Browser top bar */}
                      <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="w-3 h-3 rounded-full bg-rose-405 block" style={{ backgroundColor: '#F87171' }} />
                          <span className="w-3 h-3 rounded-full bg-amber-405 block" style={{ backgroundColor: '#FBBF24' }} />
                          <span className="w-3 h-3 rounded-full bg-emerald-405 block" style={{ backgroundColor: '#34D399' }} />
                        </div>
                        <div className="bg-white text-[10px] text-slate-400 px-8 py-0.5 rounded-md border border-slate-200 font-mono select-none truncate max-w-[200px] sm:max-w-[400px]">
                          {websiteUrl}/programmatic-seo
                        </div>
                        <div className="w-12" /> {/* spacer to balance */}
                      </div>

                      <div className="p-5 space-y-6">
                        {/* Title Header */}
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">SEO Page settings</h3>
                        </div>

                        {/* Three column inputs */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5">SEO Page base</label>
                            <input
                              type="text"
                              value={seoPageBase}
                              onChange={(e) => {
                                setSeoPageBase(e.target.value);
                                setPseoPage(0);
                              }}
                              className="w-full text-xs font-mono px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-500 text-slate-800 transition"
                              placeholder="e.g. hairdressers"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5">Slug</label>
                            <input
                              type="text"
                              value={seoPageSlug}
                              onChange={(e) => {
                                setSeoPageSlug(e.target.value);
                                setPseoPage(0);
                              }}
                              className="w-full text-xs font-mono px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-500 text-slate-800 transition"
                              placeholder="e.g. [search_term]-in-[location]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5">Archive page title</label>
                            <input
                              type="text"
                              value={seoPageArchiveTitle}
                              onChange={(e) => {
                                setSeoPageArchiveTitle(e.target.value);
                                setPseoPage(0);
                              }}
                              className="w-full text-xs px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-500 text-slate-800 transition"
                              placeholder="e.g. Best [search_term] in [location] - Expert Local Services"
                            />
                          </div>
                        </div>

                        {/* URL Structure */}
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">URL Structure</span>
                          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono text-xs text-sky-650 break-all select-all flex items-center justify-between gap-4">
                            <span className="font-semibold text-sky-600">
                              {websiteUrl}/{seoPageBase}/{seoPageSlug}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard.writeText(`${websiteUrl}/${seoPageBase}/${seoPageSlug}`);
                                setImportStatus({
                                  type: 'success',
                                  message: 'Programmatic SEO URL template copied to clipboard!'
                                });
                                setTimeout(() => setImportStatus(null), 3000);
                              }}
                              className="p-1 hover:bg-slate-200 rounded text-slate-400 hover:text-slate-700 transition cursor-pointer"
                              title="Copy URL template"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Search Terms and Locations Textareas */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5">Search terms</label>
                            <textarea
                              rows={5}
                              value={seoSearchTermsText}
                              onChange={(e) => {
                                setSeoSearchTermsText(e.target.value);
                                setPseoPage(0);
                              }}
                              className="w-full text-xs font-mono px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-500 text-slate-800 transition"
                              placeholder="hairdressers&#10;barbers&#10;hair salons"
                            />
                            <div className="text-[10px] text-slate-550 mt-1">
                              Lines: {searchTermsCount} (max: 20)
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5">Locations</label>
                            <textarea
                              rows={5}
                              value={seoLocationsText}
                              onChange={(e) => {
                                setSeoLocationsText(e.target.value);
                                setPseoPage(0);
                              }}
                              className="w-full text-xs font-mono px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-500 text-slate-800 transition"
                              placeholder="dhaka&#10;chittagong"
                            />
                            <div className="text-[10px] text-slate-550 mt-1">
                              Lines: {locationsCount} (max: 300)
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Generated Pages List */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-4.5 xs:p-6 shadow-sm space-y-4 font-sans">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                        <div>
                          <h4 className="font-bold text-slate-800 text-xs sm:text-sm flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-sky-550 animate-pulse" />
                            <span>Generated Landing Pages ({generatedUrls.length})</span>
                          </h4>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Cross-multiplying your search terms ({searchTermsCount}) and locations ({locationsCount}) instantly designs specialized search-crawler landing pages.
                          </p>
                        </div>
                        {generatedUrls.length > 0 && (
                          <button
                            type="button"
                            onClick={handleAddAllPseoToSitemap}
                            className="bg-sky-600 hover:bg-sky-500 text-white font-bold py-1.5 px-3 rounded-lg text-xs transition cursor-pointer flex items-center gap-1 shadow-sm self-start sm:self-center"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add all to Sitemap</span>
                          </button>
                        )}
                      </div>

                      {generatedUrls.length === 0 ? (
                        <div className="text-center py-8 text-slate-400 text-xs">
                          Please enter search terms and locations above to populate landing pages.
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs text-slate-650">
                              <thead>
                                <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100">
                                  <th className="py-2.5 px-3 rounded-l-lg">Target Page Slug</th>
                                  <th className="py-2.5 px-3">Archive Title Tag</th>
                                  <th className="py-2.5 px-3 text-right rounded-r-lg">Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {paginatedUrls.map((item, idx) => (
                                  <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                                    <td className="py-2.5 px-3 font-mono text-[11px] text-sky-650 font-medium select-all break-all max-w-[200px]">
                                      /{seoPageBase}/{item.url.split('/').pop()}
                                    </td>
                                    <td className="py-2.5 px-3 text-slate-800 font-medium truncate max-w-[250px]" title={item.title}>
                                      {item.title}
                                    </td>
                                    <td className="py-2.5 px-3 text-right">
                                      <div className="flex items-center justify-end gap-1.5">
                                        <button
                                          type="button"
                                          onClick={() => setActivePreviewUrl(item)}
                                          className="text-slate-500 hover:text-sky-600 hover:bg-sky-50 p-1.5 rounded-md transition cursor-pointer flex items-center gap-1 text-[10px] font-bold border border-slate-100 hover:border-sky-100"
                                        >
                                          <Eye className="w-3.5 h-3.5" />
                                          <span>Preview Layout</span>
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          {/* Pagination footer */}
                          {totalPseoPages > 1 && (
                            <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500">
                              <span>Showing {pseoPage * itemsPerPage + 1}-{Math.min((pseoPage + 1) * itemsPerPage, generatedUrls.length)} of {generatedUrls.length} landing pages</span>
                              <div className="flex gap-1">
                                <button
                                  type="button"
                                  disabled={pseoPage === 0}
                                  onClick={() => setPseoPage(prev => Math.max(0, prev - 1))}
                                  className="px-2.5 py-1 bg-white border border-slate-200 rounded hover:bg-slate-50 transition text-[10px] font-bold disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                                >
                                  Prev
                                </button>
                                <button
                                  type="button"
                                  disabled={pseoPage >= totalPseoPages - 1}
                                  onClick={() => setPseoPage(prev => Math.min(totalPseoPages - 1, prev + 1))}
                                  className="px-2.5 py-1 bg-white border border-slate-200 rounded hover:bg-slate-50 transition text-[10px] font-bold disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                                >
                                  Next
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Simulated Page Content Preview Popup */}
                    <AnimatePresence>
                      {activePreviewUrl && (
                        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-2xl w-full overflow-hidden flex flex-col max-h-[85vh]"
                          >
                            {/* Browser style frame inside preview */}
                            <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                              <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-400 block" />
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 block" />
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 block" />
                              </div>
                              <span className="text-[10px] text-slate-500 font-mono truncate max-w-[300px]">
                                {activePreviewUrl.url}
                              </span>
                              <button
                                type="button"
                                onClick={() => setActivePreviewUrl(null)}
                                className="text-slate-400 hover:text-slate-800 text-xs font-bold font-mono px-1 rounded hover:bg-slate-200 transition cursor-pointer"
                              >
                                ✕
                              </button>
                            </div>

                            {/* Simulated Page Body */}
                            <div className="p-6 overflow-y-auto space-y-6 flex-grow font-sans">
                              {/* Hero Area */}
                              <div className="text-center py-6 bg-gradient-to-b from-sky-50 to-white rounded-xl border border-sky-100 p-4 space-y-2">
                                <span className="bg-sky-100 text-sky-800 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                                  Top Search Result in {activePreviewUrl.location}
                                </span>
                                <h1 className="text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                                  {activePreviewUrl.title.split(' - ')[0]}
                                </h1>
                                <p className="text-xs text-slate-500 max-w-md mx-auto">
                                  Explore premium licensed, verified, and certified local professionals offering {activePreviewUrl.term} services directly in {activePreviewUrl.location}.
                                </p>
                              </div>

                              {/* Search metrics matching Image 1 vibe */}
                              <div className="grid grid-cols-3 gap-3">
                                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                                  <div className="text-lg font-bold text-sky-600">98%</div>
                                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">SEO Score</div>
                                </div>
                                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                                  <div className="text-lg font-bold text-emerald-600">A+</div>
                                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Mobile Friendly</div>
                                </div>
                                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                                  <div className="text-lg font-bold text-indigo-600">0.4s</div>
                                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Load Speed</div>
                                </div>
                              </div>

                              {/* Listings / Content */}
                              <div className="space-y-3">
                                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Available Local Professionals ({activePreviewUrl.location})</h4>
                                <div className="space-y-2.5">
                                  {[1, 2].map((id) => (
                                    <div key={id} className="border border-slate-150 rounded-xl p-3 flex gap-3 hover:border-slate-300 transition items-start">
                                      <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500 text-xs font-bold border border-slate-200 uppercase">
                                        {activePreviewUrl.term.charAt(0)}{id}
                                      </div>
                                      <div className="space-y-1 flex-grow">
                                        <div className="flex justify-between items-center">
                                          <h5 className="text-xs font-bold text-slate-900 capitalize">
                                            {activePreviewUrl.location} Premium {activePreviewUrl.term.slice(0, -1) || activePreviewUrl.term} #{id}
                                          </h5>
                                          <span className="text-[10px] text-amber-500 font-bold flex items-center gap-0.5">★ 4.9</span>
                                        </div>
                                        <p className="text-[10px] text-slate-400">Verified and trusted professional serving local residential and corporate clientele.</p>
                                        <div className="flex gap-4 text-[10px] text-slate-500 pt-1">
                                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-sky-500" /> {activePreviewUrl.location}</span>
                                          <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-emerald-500" /> +880-1700-0000{id}</span>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Interactive call to action */}
                              <div className="pt-4 flex justify-between items-center text-xs border-t border-slate-100">
                                <span className="text-slate-400 font-mono text-[9px]">SEO Canonical URL: /{seoPageBase}/...</span>
                                <button
                                  type="button"
                                  onClick={() => setActivePreviewUrl(null)}
                                  className="bg-slate-850 hover:bg-slate-900 text-white font-bold py-1.5 px-3 rounded-lg transition cursor-pointer"
                                >
                                  Close Preview
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        </div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}

                {activeTab === 'generator' && (
                  <motion.div
                    key="generator-tab"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-6"
                  >
                    {/* Preset Selector Banner */}
                    <div className="bg-gradient-to-r from-sky-50 to-indigo-50 rounded-2xl p-4 border border-sky-100 shadow-xs">
                      <div className="flex items-center gap-2 mb-2 font-semibold text-slate-800 text-xs sm:text-sm">
                        <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
                        <span>CHOOSE PRESET: Fast track setup configurations instantly</span>
                      </div>
                      <p className="text-xs text-slate-500 mb-3 font-sans">
                        Select a workspace template below to pre-populate required web assets optimized for direct cPanel deployment under `/tradetool`.
                      </p>
                      <div className="grid grid-cols-3 gap-2.5">
                        <button
                          type="button"
                          onClick={() => applyPresetConfig('saas')}
                          className="py-2 px-3 bg-white hover:bg-slate-50 border border-slate-200 hover:border-sky-300 rounded-xl text-xs font-semibold text-slate-700 hover:text-sky-600 transition flex flex-col sm:flex-row items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                        >
                          <Sliders className="w-3.5 h-3.5 text-sky-500" />
                          <span>SaaS Website</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => applyPresetConfig('ecommerce')}
                          className="py-2 px-3 bg-white hover:bg-slate-50 border border-slate-200 hover:border-emerald-300 rounded-xl text-xs font-semibold text-slate-700 hover:text-emerald-600 transition flex flex-col sm:flex-row items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                        >
                          <Sliders className="w-3.5 h-3.5 text-emerald-500" />
                          <span>E-commerce</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => applyPresetConfig('spa')}
                          className="py-2 px-3 bg-white hover:bg-slate-50 border border-slate-200 hover:border-indigo-300 rounded-xl text-xs font-semibold text-slate-700 hover:text-indigo-600 transition flex flex-col sm:flex-row items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                        >
                          <Sliders className="w-3.5 h-3.5 text-indigo-505" />
                          <span>Single Page</span>
                        </button>
                      </div>
                    </div>

                    {/* 🔒 cPanel & Domain Integration Center */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-4.5 xs:p-6 shadow-sm space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                          <Server className="w-5 h-5 text-sky-650" />
                          <span className="font-bold text-slate-800 text-xs sm:text-sm uppercase tracking-wide">
                            🔒 TetraHost Bangladesh cPanel Desk
                          </span>
                        </div>
                        <span className="text-[10px] bg-sky-50 text-sky-700 px-2.5 py-1 rounded-full font-mono font-bold self-start sm:self-center">
                          Server Name: {cpanelServerName}
                        </span>
                      </div>

                      {/* Credentials & Connection Summary Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1">
                            <Key className="w-3.5 h-3.5 text-indigo-505" />
                            <span>Control Panel & Hosting Details</span>
                          </h4>
                          <div className="space-y-2 text-xs font-sans text-slate-650">
                            <div className="flex justify-between py-1 border-b border-dashed border-slate-100">
                              <span className="text-slate-450">Primary Domain:</span>
                              <span className="font-mono text-slate-805 font-bold">{generatorDomain.replace(/^https?:\/\//i, '')}</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-dashed border-slate-100">
                              <span className="text-slate-450">cPanel Username:</span>
                              <span className="font-mono text-indigo-700 font-bold">{cpanelUsername}</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-dashed border-slate-100 items-center">
                              <span className="text-slate-450">FTP Hostname:</span>
                              <span className="font-mono text-slate-805 font-medium">{cpanelFtpHost}</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-dashed border-slate-100">
                              <span className="text-slate-450">Nameservers:</span>
                              <span className="font-mono text-[10px] text-slate-500 truncate max-w-[150px]" title={cpanelNs1}>
                                {cpanelNs1.split(' ')[0]}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1">
                            <HardDrive className="w-3.5 h-3.5 text-emerald-555" />
                            <span>Destination Subfolder / Target Path</span>
                          </h4>
                          <div className="space-y-2">
                            <div>
                              <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-xs font-bold">/</span>
                                <input
                                  type="text"
                                  value={generatorCpanelPath}
                                  onChange={(e) => handleDomainOrPathChange(generatorDomain, e.target.value)}
                                  className="w-full text-xs font-mono pl-6 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-sky-500 font-bold text-slate-800"
                                  placeholder="e.g. tradetool"
                                />
                              </div>
                              <p className="text-[9px] text-slate-400 font-sans mt-1 leading-normal">
                                Files compile to extract inside <code className="bg-slate-100 px-1 text-slate-600">/public_html/{generatorCpanelPath || 'root'}</code>
                              </p>
                            </div>
                            
                            <div className="space-y-3 pt-2 border-t border-slate-100">
                              <div>
                                <label className="block text-[10px] text-slate-500 font-bold mb-1 uppercase tracking-wider">Select cPanel Domain:</label>
                                <select
                                  value={generatorDomain}
                                  onChange={(e) => handleDomainOrPathChange(e.target.value, generatorCpanelPath)}
                                  className="w-full text-xs font-mono px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-500 font-semibold text-slate-700"
                                >
                                  {domainsList.map((domain, index) => (
                                    <option key={index} value={domain}>
                                      {domain}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              
                              <div>
                                <label className="block text-[10px] text-slate-500 font-bold mb-1 uppercase tracking-wider">Add New Domain Option:</label>
                                <div className="flex gap-2">
                                  <input
                                    type="text"
                                    placeholder="e.g. domain.com or https://new-site.com"
                                    value={customDomainInput}
                                    onChange={(e) => setCustomDomainInput(e.target.value)}
                                    className="flex-grow text-xs font-mono px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-500 text-slate-800"
                                  />
                                  <button
                                    type="button"
                                    onClick={handleAddNewDomain}
                                    className="bg-sky-600 hover:bg-sky-700 text-white rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer shrink-0"
                                  >
                                    Add & Select
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Advanced Settings & Credentials Drawer */}
                      <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                            <Shield className="w-3.5 h-3.5 text-sky-600" />
                            <span>Interactive Password Reference</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-[10px] font-bold text-sky-600 hover:text-sky-700 bg-white border border-slate-200 px-2 py-1 rounded-md transition cursor-pointer flex items-center gap-1"
                          >
                            {showPassword ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                            <span>{showPassword ? 'Hide Password' : 'Show Password'}</span>
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <div>
                            <label className="block text-[10px] text-slate-400 font-bold font-sans mb-1">
                              FTP / Host Password:
                            </label>
                            <input
                              type={showPassword ? 'text' : 'password'}
                              value={cpanelPassword}
                              onChange={(e) => setCpanelPassword(e.target.value)}
                              className="w-full text-xs font-mono py-1.5 px-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-500 text-slate-800"
                              placeholder="Type password for config files..."
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-400 font-bold font-sans mb-1">
                              Modify cPanel Username:
                            </label>
                            <input
                              type="text"
                              value={cpanelUsername}
                              onChange={(e) => setCpanelUsername(e.target.value)}
                              className="w-full text-xs font-mono py-1.5 px-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-500 text-slate-800"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Live FTP Console Terminal */}
                      <div className="bg-slate-900 rounded-xl p-3 border border-slate-950 font-mono text-[11px] text-slate-200 space-y-1">
                        <div className="flex items-center justify-between text-slate-500 text-[10px] border-b border-slate-800 pb-1.5 mb-1.5 font-sans">
                          <span className="flex items-center gap-1"><Terminal className="w-3.5 h-3.5 text-amber-500" /> FTP CLI QUICK CONNECT</span>
                          <span>Secure Port: 21</span>
                        </div>
                        <div className="text-emerald-400">$ ftp {cpanelUsername}@{cpanelFtpHost}</div>
                        <div className="text-slate-450">&gt; Connected to {cpanelFtpHost}. 220-Welcome to Mirage Server</div>
                        <div className="text-slate-450">&gt; Logging in as {cpanelUsername}...</div>
                        <div className="text-slate-450">&gt; cd public_html/{generatorCpanelPath || 'tradetool'}</div>
                        <div className="text-slate-300 font-bold text-[9px] mt-1 sm:mt-2 text-indigo-300 font-sans">
                          * TIP: Import the profile XML below directly into FileZilla to avoid manual typing!
                        </div>
                      </div>

                      {/* Action buttons list */}
                      <div className="flex flex-col sm:flex-row gap-2.5 pt-1.5">
                        <a
                          href={cpanelHostUrl}
                          target="_blank"
                          referrerPolicy="no-referrer"
                          className="flex-1 py-2.5 px-4 bg-slate-800 hover:bg-slate-850 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 border border-slate-950 transition cursor-pointer"
                        >
                          <ExternalLink className="w-4 h-4 text-sky-400 animate-pulse" />
                          <span>Launch Secure cPanel URL</span>
                        </a>
                        <button
                          type="button"
                          onClick={downloadFileZillaXml}
                          className="flex-1 py-2.5 px-4 bg-indigo-650 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
                        >
                          <Download className="w-4 h-4 text-indigo-200" />
                          <span>Export FileZilla Profile XML</span>
                        </button>
                      </div>

                      {/* Live Upload & Deployment Verification Checklist */}
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-150 space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-555" />
                            <span>SEO Live Deployment Checklist</span>
                          </span>
                          <span className="text-[9px] text-slate-450 text-sans">
                            Track live files uploaded to public_html/{generatorCpanelPath || 'tradetool'}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {Object.keys(generatorFiles).map((fileKey) => {
                            const isDone = !!deploymentStatus[fileKey];
                            return (
                              <label
                                key={fileKey}
                                className={`flex items-center gap-2 p-2 bg-white rounded-lg border cursor-pointer select-none transition-all ${
                                  isDone ? 'border-emerald-250 bg-emerald-10/40' : 'border-slate-200 hover:border-slate-305'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={isDone}
                                  onChange={() => {
                                    setDeploymentStatus(prev => ({
                                      ...prev,
                                      [fileKey]: !prev[fileKey]
                                    }));
                                  }}
                                  className="w-3.5 h-3.5 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                                />
                                <span className="text-[11px] font-mono text-slate-700 truncate">{fileKey}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Code structure container */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <h3 className="font-semibold text-slate-800 text-sm flex items-center gap-1.5 font-sans">
                          <Folder className="w-4.5 h-4.5 text-sky-600" />
                          <span>Workspace Project Files</span>
                        </h3>
                        <span className="text-[10px] bg-sky-50 text-sky-700 px-2.5 py-1 rounded-full font-bold uppercase shrink-0 font-mono">
                          cPanel Subroute: /{generatorCpanelPath || 'root'}
                        </span>
                      </div>

                      {/* Interactive Add Custom File / Subfolder Form */}
                      <form onSubmit={handleAddNewFile} className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-3 shadow-2xs">
                        <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                          <Plus className="w-4 h-4 text-sky-600" />
                          <span>Add Custom File or Subfolder</span>
                        </div>
                        <p className="text-[10px] text-slate-450 leading-normal font-sans">
                          Create custom files or directories. Directories are auto-created when you use slashes (e.g., <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-600 font-mono">blog/index.html</code> or <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-600 font-mono">assets/js/analytics.js</code>).
                        </p>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            required
                            placeholder="e.g. blog/seo-guide.html"
                            value={newFilePath}
                            onChange={(e) => setNewFilePath(e.target.value)}
                            className="flex-grow text-xs font-mono px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-500 text-slate-800"
                          />
                          <button
                            type="submit"
                            className="bg-sky-600 hover:bg-sky-700 text-white rounded-lg px-4 py-2 text-xs font-bold cursor-pointer transition shrink-0 flex items-center justify-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5 font-bold" />
                            <span>Add File / Subfolder</span>
                          </button>
                        </div>
                      </form>

                      <div className="space-y-3">
                        {Object.keys(generatorFiles).map((fileKey) => {
                          const fileContent = generatorFiles[fileKey] || '';
                          const isFocused = activeGeneratorFile === fileKey;
                          
                          const isHtaccess = fileKey === '.htaccess';
                          const isPackageJson = fileKey === 'package.json';
                          const isHtml = fileKey.endsWith('.html');
                          const isXml = fileKey.endsWith('.xml');

                          return (
                            <div
                              key={fileKey}
                              onClick={() => setActiveGeneratorFile(fileKey)}
                              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                                isFocused
                                  ? 'bg-white border-sky-450 shadow-sm ring-1 ring-sky-350'
                                  : 'bg-white hover:bg-slate-100 border-slate-200'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg shrink-0 ${
                                  isFocused ? 'bg-sky-50 text-sky-600' : 'bg-slate-100 text-slate-500'
                                }`}>
                                  {isHtaccess ? (
                                    <ShieldAlert className="w-4 h-4" />
                                  ) : isPackageJson ? (
                                    <FileJson className="w-4 h-4" />
                                  ) : isHtml ? (
                                    <FileCode2 className="w-4 h-4 text-orange-500" />
                                  ) : isXml ? (
                                    <FileCode className="w-4 h-4 text-amber-500" />
                                  ) : (
                                    <FileText className="w-4 h-4 text-slate-550" />
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-slate-800 font-mono truncate">{fileKey}</div>
                                  <div className="text-[10px] text-slate-400 font-sans mt-0.5">
                                    Size: {fileContent.length} bytes • Click to view in preview pane
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                                <label className="cursor-pointer text-[10px] font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 py-1.5 px-2.5 rounded-lg border border-indigo-200 flex items-center gap-1 transition-all shrink-0">
                                  <Upload className="w-3.5 h-3.5" />
                                  <span>Upload & Sync</span>
                                  <input
                                    type="file"
                                    className="hidden"
                                    accept={isHtaccess ? ".htaccess,text/*" : isPackageJson ? ".json,application/json" : isHtml ? ".html,.txt" : isXml ? ".xml" : "*"}
                                    onChange={(e) => {
                                      const expectedExt = isHtaccess ? 'htaccess' : isPackageJson ? 'json' : isHtml ? 'html' : isXml ? 'xml' : 'js';
                                      handleGeneratorUpload(e, fileKey, expectedExt);
                                    }}
                                  />
                                </label>

                                {!['package.json', 'index.html', '.htaccess', 'robots.txt', 'sitemap.xml'].includes(fileKey) && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteGeneratorFile(fileKey)}
                                    className="text-[10px] font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 p-1.5 rounded-lg border border-rose-200 transition shrink-0 flex items-center gap-1 cursor-pointer"
                                    title="Delete custom file"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Quick Text Editor */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
                      <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                        <label className="text-xs font-bold text-slate-700 flex items-center gap-1 font-sans">
                          <Sliders className="w-4 h-4 text-sky-500" />
                          <span>Quick Editor: <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-sky-600 text-[11px]">{activeGeneratorFile}</code></span>
                        </label>
                        <span className="text-[9px] text-slate-450 font-sans hidden sm:inline">
                          Saves dynamically. Right column code console updates instantly!
                        </span>
                      </div>
                      <textarea
                        value={generatorFiles[activeGeneratorFile] || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setGeneratorFiles(prev => ({
                            ...prev,
                            [activeGeneratorFile]: val
                          }));
                        }}
                        rows={10}
                        className="w-full text-xs font-mono p-3 bg-slate-900 text-slate-100 border border-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500 shadow-inner resize-y leading-relaxed"
                        placeholder="// Write or paste file code contents..."
                      />
                    </div>

                    {/* Compile & Download button */}
                    <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-950 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
                      <div className="space-y-1 text-center sm:text-left font-sans">
                        <h4 className="font-bold text-xs sm:text-sm text-yellow-500 flex items-center justify-center sm:justify-start gap-1.5">
                          <FolderClosed className="w-4.5 h-4.5 text-yellow-500" />
                          <span>READY FOR CPANEL EXPORT</span>
                        </h4>
                        <p className="text-[11px] text-slate-400 max-w-sm sm:max-w-md leading-relaxed mx-auto sm:mx-0">
                          Compiles all local folder files above (with clean extension conversion and HTML fallbacks) into a structured <code>project-folder-tfsbd.zip</code>.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={generateFolderZip}
                        className="w-full sm:w-auto py-3 px-5 bg-emerald-600 hover:bg-emerald-505 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shrink-0 shadow-lg active:translate-y-0.5"
                      >
                        <Download className="w-4 h-4 shrink-0 animate-bounce" />
                        <span>Compile & Download ZIP</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'guide' && (
                  <motion.div
                    key="guide-tab"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-6"
                  >
                    {/* Header Banner */}
                    <div className="bg-gradient-to-r from-[#1f3595] to-[#1e59cf] text-white rounded-2xl p-6 shadow-md relative overflow-hidden">
                      <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-6 opacity-10">
                        <BookOpen className="w-64 h-64" />
                      </div>
                      <div className="relative z-10 space-y-2">
                        <span className="bg-white/25 text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full tracking-wider border border-white/20">
                          Complete Interactive Manual
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold font-sans">
                          PRO SEO Suite User Guide & Docs
                        </h2>
                        <p className="text-xs sm:text-sm text-sky-100 max-w-2xl font-sans font-light leading-relaxed">
                          Learn how to design verified Sitemap registries, manage crawlers via Robots.txt, scale traffic using Programmatic SEO, and deploy directly to cPanel.
                        </p>
                      </div>
                    </div>

                    {/* Section Selector Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveGuideSection('intro')}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
                          activeGuideSection === 'intro'
                            ? 'bg-sky-50 text-sky-655 border-sky-200 shadow-2xs'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <Sliders className="w-3.5 h-3.5" />
                        <span>1. Overview</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveGuideSection('features')}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
                          activeGuideSection === 'features'
                            ? 'bg-sky-50 text-sky-655 border-sky-200 shadow-2xs'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>2. Tab Reference</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveGuideSection('cpanel')}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
                          activeGuideSection === 'cpanel'
                            ? 'bg-sky-50 text-sky-655 border-sky-200 shadow-2xs'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <Server className="w-3.5 h-3.5" />
                        <span>3. cPanel Guide</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveGuideSection('checklist')}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
                          activeGuideSection === 'checklist'
                            ? 'bg-sky-50 text-sky-655 border-sky-200 shadow-2xs'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>4. Checklist</span>
                      </button>
                    </div>

                    {/* Active Section Content Container */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">
                      {activeGuideSection === 'intro' && (
                        <div className="space-y-4">
                          <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                            <Sliders className="w-5 h-5 text-sky-600" />
                            <span>1. System Architecture Overview</span>
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                            The **PRO SEO Suite** is an all-in-one search indexation workshop designed for rapid development. It consolidates crucial crawlers and social metadata assets into a live synchronized dashboard.
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-150 space-y-2">
                              <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wide">📦 Generated File Structure</h4>
                              <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                                When compiled using the compiler tab, a complete package is generated that contains:
                              </p>
                              <ul className="text-[11px] text-slate-600 space-y-1 font-mono pl-1.5">
                                <li>📄 sitemap.xml</li>
                                <li>📄 robots.txt</li>
                                <li>📄 meta-tags.html</li>
                                <li>📄 pseo-pages.json</li>
                                <li>📄 package.json</li>
                              </ul>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-150 space-y-2">
                              <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wide">💡 Built for Local SEO Scaling</h4>
                              <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                                Programmatic SEO dynamically crafts targeting profiles multiplying services with geo-locations, creating landing pages indexed through the automated sitemap synchronizer.
                              </p>
                              <div className="text-[11px] font-bold text-sky-700 bg-sky-50 px-3 py-1.5 rounded-lg border border-sky-100 flex items-center gap-1">
                                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                                <span>100% Google Schema compliant</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeGuideSection === 'features' && (
                        <div className="space-y-5">
                          <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-sky-600" />
                            <span>2. Tab-by-Tab Feature Walkthrough</span>
                          </h3>

                          <div className="space-y-3 font-sans">
                            <div className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-150">
                              <div className="p-2 bg-white rounded-lg border border-slate-200 text-sky-600 shrink-0 h-9 w-9 flex items-center justify-center">
                                <FileCode className="w-5 h-5" />
                              </div>
                              <div className="space-y-1">
                                <h4 className="font-bold text-xs sm:text-sm text-slate-800">🗺️ Sitemap Builder</h4>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                  Add canonical URLs, configure their change frequency, and define crawl priorities. Features hreflang injections for multilingual directories.
                                </p>
                              </div>
                            </div>

                            <div className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-150">
                              <div className="p-2 bg-white rounded-lg border border-slate-200 text-sky-600 shrink-0 h-9 w-9 flex items-center justify-center">
                                <FileText className="w-5 h-5" />
                              </div>
                              <div className="space-y-1">
                                <h4 className="font-bold text-xs sm:text-sm text-slate-800">🤖 Robots.txt Configurator</h4>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                  Compose rules instructing robots which directories are private. Includes live path testing to check bot behavior before publishing.
                                </p>
                              </div>
                            </div>

                            <div className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-150">
                              <div className="p-2 bg-white rounded-lg border border-slate-200 text-sky-600 shrink-0 h-9 w-9 flex items-center justify-center">
                                <Share2 className="w-5 h-5" />
                              </div>
                              <div className="space-y-1">
                                <h4 className="font-bold text-xs sm:text-sm text-slate-800">🏷️ Meta & Social tags</h4>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                  Generate tags for Google search results, Facebook OpenGraph, and X Cards. Features a live simulated mockup of social previews.
                                </p>
                              </div>
                            </div>

                            <div className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-150">
                              <div className="p-2 bg-white rounded-lg border border-slate-200 text-sky-600 shrink-0 h-9 w-9 flex items-center justify-center">
                                <Sparkles className="w-5 h-5" />
                              </div>
                              <div className="space-y-1">
                                <h4 className="font-bold text-xs sm:text-sm text-slate-800">⚡ Programmatic SEO Engine</h4>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                  Multiply lists of search keywords and target cities instantly to generate landing-page URLs. Sync them into your sitemap with a single click.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeGuideSection === 'cpanel' && (
                        <div className="space-y-4 font-sans">
                          <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                            <Server className="w-5 h-5 text-sky-600" />
                            <span>3. cPanel & Hosting Deploy Instructions</span>
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            To load your compiled SEO assets into a live production web server via cPanel, follow this standardized step-by-step procedure:
                          </p>

                          <div className="space-y-3.5 pl-2">
                            <div className="relative pl-6 pb-2 border-l-2 border-sky-100">
                              <div className="absolute -left-1.5 top-0 w-3.5 h-3.5 rounded-full bg-sky-500 border-2 border-white" />
                              <span className="text-[10px] font-extrabold text-sky-600 uppercase tracking-wide">Step 1</span>
                              <h4 className="font-bold text-xs text-slate-800 mt-0.5">Download Compiled ZIP Package</h4>
                              <p className="text-xs text-slate-500 mt-1">
                                Go to the **ZIP Gen** tab, choose your deployment presets, then click the green **Compile & Download ZIP** button to fetch your files.
                              </p>
                            </div>

                            <div className="relative pl-6 pb-2 border-l-2 border-sky-100">
                              <div className="absolute -left-1.5 top-0 w-3.5 h-3.5 rounded-full bg-sky-500 border-2 border-white" />
                              <span className="text-[10px] font-extrabold text-sky-600 uppercase tracking-wide">Step 2</span>
                              <h4 className="font-bold text-xs text-slate-800 mt-0.5">Access cPanel File Manager</h4>
                              <p className="text-xs text-slate-500 mt-1">
                                Login to your cPanel hosting account, navigate to **File Manager**, and enter the root directory, typically named **\`public_html\`**.
                              </p>
                            </div>

                            <div className="relative pl-6 pb-2 border-l-2 border-sky-100">
                              <div className="absolute -left-1.5 top-0 w-3.5 h-3.5 rounded-full bg-sky-500 border-2 border-white" />
                              <span className="text-[10px] font-extrabold text-sky-600 uppercase tracking-wide">Step 3</span>
                              <h4 className="font-bold text-xs text-slate-800 mt-0.5">Upload and Extract Assets</h4>
                              <p className="text-xs text-slate-500 mt-1">
                                Upload \`sitemap.xml\` and \`robots.txt\` directly into \`public_html\`. If you are using a subfolder (e.g. \`/tradetool\`), create the subdirectory and extract there.
                              </p>
                            </div>

                            <div className="relative pl-6">
                              <div className="absolute -left-1.5 top-0 w-3.5 h-3.5 rounded-full bg-sky-500 border-2 border-white" />
                              <span className="text-[10px] font-extrabold text-sky-600 uppercase tracking-wide">Step 4</span>
                              <h4 className="font-bold text-xs text-slate-800 mt-0.5">Incorporate Meta-Tags into index.html</h4>
                              <p className="text-xs text-slate-500 mt-1">
                                Open your primary index file in a code editor, copy the contents from \`meta-tags.html\`, and paste them directly within the \`<head> ... </head>\` section.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeGuideSection === 'checklist' && (
                        <div className="space-y-5">
                          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <div>
                              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                <span>4. Pro SEO Audit & Deploy Checklist</span>
                              </h3>
                              <p className="text-xs text-slate-500 mt-0.5">
                                Keep track of indexation steps before pushing live. Ticks save automatically.
                              </p>
                            </div>
                            
                            {/* Simple completion percentage meter */}
                            <div className="text-right shrink-0">
                              <span className="text-xs font-bold text-slate-700 font-mono">
                                {Object.values(seoChecklist).filter(Boolean).length} / {Object.keys(seoChecklist).length} Done
                              </span>
                              <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1 border border-slate-200">
                                <div
                                  className="h-full bg-emerald-500 transition-all duration-350"
                                  style={{
                                    width: `${(Object.values(seoChecklist).filter(Boolean).length / Object.keys(seoChecklist).length) * 100}%`
                                  }}
                                />
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-3 font-sans">
                            <button
                              type="button"
                              onClick={() => setSeoChecklist(prev => ({ ...prev, sitemapSubmitted: !prev.sitemapSubmitted }))}
                              className={`p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                                seoChecklist.sitemapSubmitted
                                  ? 'bg-emerald-50/20 border-emerald-200 shadow-xs'
                                  : 'bg-white hover:bg-slate-50 border-slate-200 shadow-2xs'
                              }`}
                            >
                              <div className={`mt-0.5 w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 transition-all ${
                                seoChecklist.sitemapSubmitted ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white'
                              }`}>
                                {seoChecklist.sitemapSubmitted && <Check className="w-3.5 h-3.5" />}
                              </div>
                              <div className="space-y-0.5">
                                <span className="text-xs font-bold text-slate-800">Map All Target URLs in Sitemap.xml</span>
                                <p className="text-[11px] text-slate-500 leading-relaxed">
                                  Check that your website links have appropriate priority values (0.1 to 1.0) and accurate last modification timestamps.
                                </p>
                              </div>
                            </button>

                            <button
                              type="button"
                              onClick={() => setSeoChecklist(prev => ({ ...prev, robotsBlockedPrivate: !prev.robotsBlockedPrivate }))}
                              className={`p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                                seoChecklist.robotsBlockedPrivate
                                  ? 'bg-emerald-50/20 border-emerald-200 shadow-xs'
                                  : 'bg-white hover:bg-slate-50 border-slate-200 shadow-2xs'
                              }`}
                            >
                              <div className={`mt-0.5 w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 transition-all ${
                                seoChecklist.robotsBlockedPrivate ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white'
                              }`}>
                                {seoChecklist.robotsBlockedPrivate && <Check className="w-3.5 h-3.5" />}
                              </div>
                              <div className="space-y-0.5">
                                <span className="text-xs font-bold text-slate-800">Exclude Private Subfolders in Robots.txt</span>
                                <p className="text-[11px] text-slate-500 leading-relaxed">
                                  Prevent crawling of `/admin/`, billing areas, or internal development folders using proper Disallow statements.
                                </p>
                              </div>
                            </button>

                            <button
                              type="button"
                              onClick={() => setSeoChecklist(prev => ({ ...prev, pSeoSitemapSync: !prev.pSeoSitemapSync }))}
                              className={`p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                                seoChecklist.pSeoSitemapSync
                                  ? 'bg-emerald-50/20 border-emerald-200 shadow-xs'
                                  : 'bg-white hover:bg-slate-50 border-slate-200 shadow-2xs'
                              }`}
                            >
                              <div className={`mt-0.5 w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 transition-all ${
                                seoChecklist.pSeoSitemapSync ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white'
                              }`}>
                                {seoChecklist.pSeoSitemapSync && <Check className="w-3.5 h-3.5" />}
                              </div>
                              <div className="space-y-0.5">
                                <span className="text-xs font-bold text-slate-800">Synchronize Programmatic SEO into Active Sitemap</span>
                                <p className="text-[11px] text-slate-500 leading-relaxed">
                                  Use the **P-SEO Engine** generator's bulk action to push newly minted dynamic local pages instantly to your live sitemap url list.
                                </p>
                              </div>
                            </button>

                            <button
                              type="button"
                              onClick={() => setSeoChecklist(prev => ({ ...prev, hreflangsVerified: !prev.hreflangsVerified }))}
                              className={`p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                                seoChecklist.hreflangsVerified
                                  ? 'bg-emerald-50/20 border-emerald-200 shadow-xs'
                                  : 'bg-white hover:bg-slate-50 border-slate-200 shadow-2xs'
                              }`}
                            >
                              <div className={`mt-0.5 w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 transition-all ${
                                seoChecklist.hreflangsVerified ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white'
                              }`}>
                                {seoChecklist.hreflangsVerified && <Check className="w-3.5 h-3.5" />}
                              </div>
                              <div className="space-y-0.5">
                                <span className="text-xs font-bold text-slate-800">Confirm Multilingual Hreflang Attributes</span>
                                <p className="text-[11px] text-slate-500 leading-relaxed">
                                  If your site supports multilingual versions (e.g., Bangla and English), ensure alternates are defined so bots map them.
                                </p>
                              </div>
                            </button>

                            <button
                              type="button"
                              onClick={() => setSeoChecklist(prev => ({ ...prev, ogImageAdded: !prev.ogImageAdded }))}
                              className={`p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                                seoChecklist.ogImageAdded
                                  ? 'bg-emerald-50/20 border-emerald-200 shadow-xs'
                                  : 'bg-white hover:bg-slate-50 border-slate-200 shadow-2xs'
                              }`}
                            >
                              <div className={`mt-0.5 w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 transition-all ${
                                seoChecklist.ogImageAdded ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white'
                              }`}>
                                {seoChecklist.ogImageAdded && <Check className="w-3.5 h-3.5" />}
                              </div>
                              <div className="space-y-0.5">
                                <span className="text-xs font-bold text-slate-800">Provide High-Resolution Open Graph Image Link</span>
                                <p className="text-[11px] text-slate-500 leading-relaxed">
                                  Social sites require a high-quality visual card image (at least 1200x630px) to formulate a high-clickthrough shared card preview.
                                </p>
                              </div>
                            </button>

                            <button
                              type="button"
                              onClick={() => setSeoChecklist(prev => ({ ...prev, cpanelUploaded: !prev.cpanelUploaded }))}
                              className={`p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                                seoChecklist.cpanelUploaded
                                  ? 'bg-emerald-50/20 border-emerald-200 shadow-xs'
                                  : 'bg-white hover:bg-slate-50 border-slate-200 shadow-2xs'
                              }`}
                            >
                              <div className={`mt-0.5 w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 transition-all ${
                                seoChecklist.cpanelUploaded ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white'
                              }`}>
                                {seoChecklist.cpanelUploaded && <Check className="w-3.5 h-3.5" />}
                              </div>
                              <div className="space-y-0.5">
                                <span className="text-xs font-bold text-slate-800">Upload Zip & Confirm cPanel Live Indexation</span>
                                <p className="text-[11px] text-slate-500 leading-relaxed">
                                  Verify that `https://yourdomain.com/sitemap.xml` responds correctly with standard XML schema and no HTTP parsing errors.
                                </p>
                              </div>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'modify-studio' && (
                  <motion.div
                    key="modify-studio-tab"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-6 animate-fade-in"
                  >
                    {/* Header Banner */}
                    <div className="bg-gradient-to-r from-indigo-650 via-indigo-700 to-indigo-850 text-white rounded-2xl p-6 shadow-md relative overflow-hidden">
                      <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-6 opacity-10">
                        <Sliders className="w-64 h-64" />
                      </div>
                      <div className="relative z-10 space-y-2">
                        <span className="bg-white/20 text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full tracking-wider border border-white/25">
                          Workspace Customize Studio
                        </span>
                        <h2 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
                          <span>Modify Studio</span>
                          <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse shrink-0" />
                        </h2>
                        <p className="text-xs text-indigo-100 max-w-xl leading-relaxed">
                          Welcome to the advanced custom modification workspace! Attach supporting files, corporate branding resources, and custom modules to bundle together inside your final cPanel project deployment export package.
                        </p>
                      </div>
                    </div>

                    {/* Attachment Manager */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-2xs">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                        <div className="space-y-0.5">
                          <h3 className="font-bold text-slate-850 text-sm flex items-center gap-2">
                            <Upload className="w-4.5 h-4.5 text-indigo-600 animate-bounce" />
                            <span>Attachment Manager</span>
                          </h3>
                          <p className="text-[11px] text-slate-500">
                            Select, rename, and manage additional supporting assets to pack in your ZIP.
                          </p>
                        </div>
                        {attachedFiles.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setAttachedFiles([])}
                            className="text-xs font-semibold text-rose-600 hover:text-rose-700 transition flex items-center gap-1 cursor-pointer bg-rose-50 hover:bg-rose-100/60 px-3 py-1.5 rounded-lg border border-rose-200"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Clear All</span>
                          </button>
                        )}
                      </div>

                      {/* Dropzone area */}
                      <div
                        onDragOver={(e) => { e.preventDefault(); setIsDragOverAttachment(true); }}
                        onDragLeave={() => setIsDragOverAttachment(false)}
                        onDrop={handleAttachmentDrop}
                        className={`border-2 border-dashed rounded-2xl p-6 transition-all text-center flex flex-col items-center justify-center gap-3 cursor-pointer relative ${
                          isDragOverAttachment
                            ? 'border-indigo-500 bg-indigo-50/40 scale-101 shadow-inner'
                            : 'border-slate-250 hover:border-slate-350 hover:bg-slate-50/50 bg-slate-50/20'
                        }`}
                      >
                        <input
                          type="file"
                          id="attachment-file-input"
                          multiple
                          onChange={handleAttachmentUpload}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500 border border-indigo-100">
                          <Plus className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-800">
                            Drag & drop attachments or <span className="text-indigo-600 hover:underline">browse files</span>
                          </p>
                          <p className="text-[10px] text-slate-400 mt-1 max-w-sm mx-auto">
                            Add images, PDFs, spreadsheets, documents, HTML templates, or CSS files to bundle in your root zip package.
                          </p>
                        </div>
                      </div>

                      {/* Attachment List */}
                      {attachedFiles.length === 0 ? (
                        <div className="text-center py-8 bg-slate-50/50 border border-slate-100 rounded-xl">
                          <FolderClosed className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                          <p className="text-xs text-slate-500 font-medium">No attachments added yet</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">Files uploaded here will export directly inside the cPanel bundle</p>
                        </div>
                      ) : (
                        <div className="space-y-2.5">
                          <h4 className="text-[10px] font-bold text-slate-450 uppercase tracking-wider flex items-center justify-between">
                            <span>Uploaded Files ({attachedFiles.length})</span>
                            <span>Total Size: {(attachedFiles.reduce((sum, f) => sum + f.size, 0) / 1024).toFixed(1)} KB</span>
                          </h4>
                          <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-xl overflow-hidden bg-slate-50/30">
                            {attachedFiles.map((file) => {
                              const isImg = file.type.startsWith('image/') || file.name.endsWith('.png') || file.name.endsWith('.jpg') || file.name.endsWith('.jpeg') || file.name.endsWith('.svg');
                              const isCode = file.name.endsWith('.html') || file.name.endsWith('.css') || file.name.endsWith('.js') || file.name.endsWith('.json');
                              
                              return (
                                <div
                                  key={file.id}
                                  className="p-3 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/40 transition"
                                >
                                  <div className="flex items-center gap-3 min-w-0 flex-1">
                                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                                      isImg ? 'bg-amber-50 border-amber-100 text-amber-500' : isCode ? 'bg-sky-50 border-sky-100 text-sky-500' : 'bg-indigo-50 border-indigo-100 text-indigo-500'
                                    }`}>
                                      {isImg ? (
                                        <Image className="w-5 h-5" />
                                      ) : isCode ? (
                                        <FileCode className="w-5 h-5" />
                                      ) : (
                                        <FileText className="w-5 h-5" />
                                      )}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <div className="flex items-center gap-1.5">
                                        <input
                                          type="text"
                                          value={file.name}
                                          onChange={(e) => renameAttachment(file.id, e.target.value)}
                                          className="text-xs font-bold text-slate-800 bg-transparent hover:bg-slate-100/60 focus:bg-white focus:ring-1 focus:ring-indigo-500 focus:outline-none border-none rounded px-1.5 py-0.5 truncate w-full"
                                          title="Click to rename"
                                        />
                                      </div>
                                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono mt-0.5 px-1.5">
                                        <span>{(file.size / 1024).toFixed(1)} KB</span>
                                        <span>•</span>
                                        <span className="uppercase">{file.type.split('/').pop() || 'File'}</span>
                                        <span>•</span>
                                        <span>{file.isBinary ? 'Binary Asset' : 'Text Code'}</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center justify-end gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => downloadSingleAttachment(file)}
                                      className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                                      title="Download attachment file"
                                    >
                                      <Download className="w-4 h-4" strokeWidth={2.5} />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => deleteAttachment(file.id)}
                                      className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                                      title="Delete file"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Info callout */}
                      <div className="bg-indigo-50/45 border border-indigo-100 rounded-2xl p-4 flex items-start gap-3">
                        <Info className="w-4.5 h-4.5 text-indigo-500 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <h4 className="text-xs font-bold text-indigo-900 leading-tight">Bundle Integration Note</h4>
                          <p className="text-[11px] text-indigo-750 leading-relaxed">
                            All attachments listed above are parsed dynamically and injected seamlessly alongside your <strong>robots.txt</strong>, <strong>sitemap.xml</strong>, and <strong>.htaccess</strong> files when you compile the bundle using the cPanel exporter. This makes it effortless to pack static CSS/JS assets, images, and HTML overrides into a single clean deployment ZIP.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Quick deployment actions inside the card */}
                    <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-950 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
                      <div className="space-y-1 text-center sm:text-left font-sans">
                        <h4 className="font-bold text-xs sm:text-sm text-yellow-500 flex items-center justify-center sm:justify-start gap-1.5">
                          <FolderClosed className="w-4.5 h-4.5 text-yellow-500 animate-pulse" />
                          <span>EXPORT WITH ATTACHED FILES</span>
                        </h4>
                        <p className="text-[11px] text-slate-400 max-w-sm sm:max-w-md leading-relaxed mx-auto sm:mx-0">
                          Package {attachedFiles.length} uploaded attachment{attachedFiles.length !== 1 ? 's' : ''} plus sitemap, robots, and redirects into a single, structured <code>project-folder-tfsbd.zip</code>.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={generateFolderZip}
                        className="w-full sm:w-auto py-3 px-5 bg-emerald-600 hover:bg-emerald-505 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shrink-0 shadow-lg active:translate-y-0.5"
                      >
                        <Download className="w-4 h-4 shrink-0 animate-bounce" />
                        <span>Download Complete ZIP Package</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Quick-Tips Accordion Helper */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <button
              onClick={() => setQuickTipsOpen(!quickTipsOpen)}
              className="flex items-center justify-between w-full font-semibold text-slate-800 text-sm focus:outline-none cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4.5 h-4.5 text-amber-500" />
                <span>SEO Reference Center (Google Standards)</span>
              </div>
              <span className="text-xs text-slate-400 font-mono">{quickTipsOpen ? '[Hide]' : '[Show]'}</span>
            </button>
            
            <AnimatePresence>
              {quickTipsOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1.5 flex items-center gap-1">
                        🏆 Sitemap.xml Best Practices
                      </h4>
                      <ul className="space-y-1 list-disc list-inside">
                        <li>Absolute URLs starting with http/https are strictly required.</li>
                        <li>Format last modification timestamp correctly as <code className="bg-slate-100 px-1 rounded">YYYY-MM-DD</code>.</li>
                        <li>Only include canonical URLs (exclude duplicate pages, redirects).</li>
                        <li>Keep file size under 50MB and number of URLs under 50,000.</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1.5 flex items-center gap-1">
                        🤖 Robots.txt Directives
                      </h4>
                      <ul className="space-y-1 list-disc list-inside">
                        <li>Standard directive values are case-sensitive.</li>
                        <li>Include a reference to your Sitemap URL at the end of the robots.txt file.</li>
                        <li>Avoid blocking static CSS or JS, as Google needs to see pages visually.</li>
                        <li>User-agent <code className="bg-slate-100 px-1 rounded">*</code> matches all bots unless overridden.</li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* RIGHT COLUMN: Code Output Preview (5 cols) */}
        <section className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-8">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-lg flex flex-col">
            
            {/* Dark Terminal Top Panel Header */}
            <div className="bg-slate-950 px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <span className="text-xs text-slate-400 font-mono ml-1 shrink-0">
                  {activeTab === 'sitemap' ? 'sitemap.xml' : activeTab === 'robots' ? 'robots.txt' : activeTab === 'htaccess' ? '.htaccess' : activeTab === 'metadata' ? 'meta-tags.html' : activeTab === 'guide' ? 'GUIDE.md' : activeTab === 'modify-studio' ? 'attachments-manifest.json' : activeGeneratorFile}
                </span>

                {/* Sub-tab selection with beautiful pill buttons */}
                <div className="flex bg-slate-900 rounded-lg p-0.5 border border-slate-800 ml-0 md:ml-4 select-none">
                  <button
                    onClick={() => setPreviewMode('code')}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono transition-all cursor-pointer ${
                      previewMode === 'code'
                        ? 'bg-slate-850 text-sky-400 font-bold border border-slate-750'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <FileCode2 className="w-3 h-3 text-sky-450" />
                    <span>{uiLang === 'bn' ? 'কোড' : 'Code'}</span>
                  </button>
                  <button
                    onClick={() => setPreviewMode('google-preview')}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono transition-all cursor-pointer ${
                      previewMode === 'google-preview'
                        ? 'bg-slate-850 text-emerald-400 font-bold border border-slate-750'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Search className="w-3 h-3 text-emerald-500" />
                    <span>{uiLang === 'bn' ? 'গুগল প্রিভিউ' : 'Google SERP'}</span>
                  </button>
                </div>
              </div>

              {/* Action items */}
              <div className="flex items-center gap-2 justify-end">
                <button
                  id="btn-copy-code"
                  onClick={copyToClipboard}
                  className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 hover:text-white transition text-slate-350 text-xs px-2.5 py-1.5 rounded-lg font-medium cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>

                <button
                  id="btn-download-file"
                  onClick={downloadFile}
                  className="flex items-center gap-1 bg-sky-600 hover:bg-sky-505 text-white transition text-xs px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
              </div>
            </div>

            {/* Generated Code or Google Search Result Preview Block */}
            {previewMode === 'code' ? (
              <pre className="p-4 overflow-auto max-h-[460px] min-h-[320px] bg-slate-900 border-none rounded-none scrollbar-thin">
                {renderHighlightedCode()}
              </pre>
            ) : (
              <div className="p-4 overflow-auto max-h-[460px] min-h-[320px] bg-slate-900 border-none rounded-none scrollbar-thin">
                <GoogleRichPreview
                  ogConfig={ogConfig}
                  websiteUrl={websiteUrl}
                  generatedJsonLd={generatedJsonLd}
                  enableOrgSchema={enableOrgSchema}
                  enableWebSchema={enableWebSchema}
                  schemaOrgName={schemaOrgName}
                  schemaWebName={schemaWebName}
                  schemaLogoUrl={schemaLogoUrl}
                  schemaPhone={schemaPhone}
                  schemaSocials={schemaSocials}
                  schemaSitelinksSearch={schemaSitelinksSearch}
                  checkPathIndexability={checkPathIndexability}
                  uiLang={uiLang}
                />
              </div>
            )}

            {/* Code Statistics Dashboard Footer */}
            <div className="bg-slate-950 p-3.5 border-t border-slate-800 text-xs text-slate-400 flex justify-between items-center font-mono">
              <div>
                Size:{' '}
                <span className="text-amber-400 font-bold">
                  {(activeTab === 'sitemap' ? generatedXml.length : activeTab === 'robots' ? generatedRobotsTxt.length : activeTab === 'htaccess' ? generatedHtaccess.length : activeTab === 'metadata' ? generatedOgHtml.length : activeTab === 'guide' ? generatedUserGuideMd.length : activeTab === 'modify-studio' ? generatedAttachmentsJson.length : (generatorFiles[activeGeneratorFile] || '').length)} B
                </span>
              </div>
              <div>
                Format:{' '}
                <span className="text-sky-400 uppercase font-bold">
                  {activeTab === 'sitemap' ? 'XML urlset' : activeTab === 'robots' ? 'ANSI TEXT' : activeTab === 'htaccess' ? 'CONF TEXT' : activeTab === 'metadata' ? 'HTML markup' : activeTab === 'guide' ? 'MARKDOWN' : activeTab === 'modify-studio' ? 'JSON MANIFEST' : (activeGeneratorFile.split('.').pop() || 'TEXT').toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live compiler</span>
              </div>
            </div>
          </div>

          {/* REALTIME SYSTEM SEO AUDIT AUDITING REPORT */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-slate-900 text-sm mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500" />
                Real-Time SEO Audit Checks
              </span>
              <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-mono font-medium text-xs">
                {validationIssues.length} issues detected
              </span>
            </h3>

            <div className="space-y-2.5 max-h-[220px] overflow-y-auto">
              <AnimatePresence mode="popLayout">
                {validationIssues.length === 0 ? (
                  <motion.div
                    key="success-all-clear"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-emerald-800 text-xs">A+ Configuration</h5>
                      <p className="text-emerald-700 text-xs mt-0.5 leading-relaxed">
                        Amazing! All compliance checks pass perfectly. Your sitemap.xml and robots.txt follow precise, indexable Google SEO recommendations.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  validationIssues.map((issue, idx) => (
                    <motion.div
                      key={`${issue.source}-${issue.message}-${idx}`}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      layout
                      className={`p-3 rounded-lg border flex items-start gap-2.5 text-xs ${
                        issue.type === 'error'
                          ? 'bg-red-50/50 border-red-100 text-red-800'
                          : 'bg-amber-50/50 border-amber-100 text-amber-850'
                      }`}
                    >
                      {issue.type === 'error' ? (
                        <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      )}
                      <div className="leading-snug text-slate-700">
                        <span className="font-bold uppercase tracking-wider text-[10px] mr-1 px-1.5 py-0.5 bg-white/70 rounded inline-block text-slate-800">
                          {issue.source}
                        </span>
                        {issue.message}
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

      </main>

      {/* Persistent global footer */}
      <footer className={`${containerWidthClass} w-full mx-auto mt-12 bg-white rounded-2xl border border-slate-200 ${cardPaddingClass} shadow-sm space-y-6 text-slate-550 text-xs transition-all duration-300`}>
        {/* Top bar with links and simple copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-slate-500 font-medium">
            © {new Date().getFullYear()} SEO Suite & Sitemap Generator. Built for deployment on Google Cloud.
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview"
              target="_blank"
              rel="noreferrer"
              className="hover:text-indigo-600 transition flex items-center gap-1 font-sans text-slate-500"
            >
              Google Sitemaps Guide <ExternalLink className="w-3 h-3" />
            </a>
            <span className="text-slate-300">|</span>
            <a
              href="./robots.txt"
              target="_blank"
              className="hover:text-indigo-600 transition flex items-center gap-1 font-mono text-slate-500"
            >
              /robots.txt <ExternalLink className="w-3 h-3" />
            </a>
            <span className="text-slate-300">|</span>
            <a
              href="./sitemap.xml"
              target="_blank"
              className="hover:text-indigo-600 transition flex items-center gap-1 font-mono text-slate-500"
            >
              /sitemap.xml <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Developer Profile & Corporate Information Card */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 md:p-6 transition-all hover:bg-slate-50/80 hover:shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            {/* Developer branding/name column */}
            <div className="md:col-span-5 space-y-3.5">
              {/* MAAK Tech Logo Branding */}
              <div className="bg-white rounded-xl p-2.5 border border-slate-250 shadow-xs max-w-[210px] transform hover:scale-102 transition duration-200">
                <MaakTechLogo className="h-10 w-auto" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-sm shrink-0">
                  <span className="font-sans font-bold text-sm tracking-wider">AK</span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 tracking-tight leading-none">
                    Md Alaul Karim Mukul
                  </h4>
                  <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                    Lead Web Developer & SEO Strategist
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 text-slate-500 text-[11px] leading-relaxed">
                <MapPin className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                <span>
                  Hadi Mansion, 687 E/2 Pranhoridas Road<br />
                  Pahartoli, Chittagong-4219, Bangladesh
                </span>
              </div>
            </div>

            {/* Contact details columns */}
            <div className="md:col-span-4 space-y-2 text-[11px] border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-5">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                Contact & Communication
              </h5>
              
              <div className="flex items-center gap-2 text-slate-550">
                <Phone className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span className="font-mono">
                  Tel: +880312772319 | Mob: +8801721117665
                </span>
              </div>

              <div className="flex items-start gap-2 text-slate-550 leading-tight">
                <Mail className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5 font-mono">
                  <a href="mailto:a.karim@tfsbd.com" className="hover:underline hover:text-indigo-600 transition">
                    a.karim@tfsbd.com
                  </a>
                  <a href="mailto:alaulkarimmukul@gmail.com" className="hover:underline hover:text-indigo-600 transition">
                    alaulkarimmukul@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Corporate & verification details */}
            <div className="md:col-span-3 space-y-2 text-[11px] border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-5">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                Corporate Registry
              </h5>

              <div className="flex items-center gap-2 text-slate-550">
                <Globe className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <a 
                  href="https://www.tfsbd.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="font-mono font-medium text-indigo-650 hover:underline hover:text-indigo-700 transition"
                >
                  www.tfsbd.com
                </a>
              </div>

              <div className="flex items-center gap-2 text-slate-550">
                <Building2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <div>
                  <span className="text-slate-400">Biz Reg No:</span>{' '}
                  <span className="font-mono font-semibold bg-slate-200/50 text-slate-700 px-1 py-0.25 rounded">
                    89791
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </footer>

      {/* Floating Sparkles/Bot trigger button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        <AnimatePresence>
          {!isAgentOpen && parsedSuggestion && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-indigo-650 text-white text-xs py-2.5 px-4 rounded-xl shadow-lg border border-indigo-500 mb-2 max-w-xs flex flex-col gap-1.5"
            >
              <div className="flex items-center gap-1.5 font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Recommendation Ready</span>
              </div>
              <p className="text-[11px] opacity-90 leading-tight font-medium">I have generated new Open Graph suggestions for your site.</p>
              <button
                onClick={() => applyAiSuggestion(parsedSuggestion)}
                className="bg-white text-indigo-750 hover:text-indigo-800 font-bold px-2.5 py-1.5 rounded-lg text-[10px] w-full hover:bg-slate-50 transition uppercase tracking-wider cursor-pointer"
              >
                Apply instantly
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setIsAgentOpen(!isAgentOpen)}
          className={`flex items-center gap-2 h-14 px-5 rounded-full shadow-2xl transition-all cursor-pointer font-semibold group ${
            isAgentOpen
              ? 'bg-rose-500 text-white hover:bg-rose-600'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:scale-105'
          }`}
        >
          {isAgentOpen ? (
            <>
              <span className="text-[13px] tracking-wide">Close Copilot</span>
              <div className="w-5 h-5 flex items-center justify-center font-bold text-sm">✕</div>
            </>
          ) : (
            <>
              <div className="relative">
                <Bot className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white animate-pulse" />
              </div>
              <span className="text-sm tracking-wide">AI SEO Copilot</span>
              <span className="bg-indigo-500 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-md text-indigo-100 group-hover:bg-indigo-600">
                Live
              </span>
            </>
          )}
        </button>
      </div>

      {/* Right Drawer Panel overlay */}
      <AnimatePresence>
        {isAgentOpen && (
          <>
            {/* Backdrop click dismisser for mobile */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAgentOpen(false)}
              className="fixed inset-0 bg-slate-900 z-45 lg:hidden"
            />

            <motion.div
              initial={{ x: '100%', opacity: 0.95 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-white shadow-2xl z-45 border-l border-slate-200 flex flex-col"
            >
              {/* Drawer Header */}
              <div className="p-5 border-b border-slate-150 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-650">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 text-base leading-tight flex items-center gap-1.5">
                      AI SEO Copilot
                      <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.25 rounded-md uppercase tracking-wider">
                        Online
                      </span>
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">Powering click-through and social meta logic</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsAgentOpen(false)}
                  className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Drawer Content Feed */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50">
                {agentMessages.map((msg, idx) => (
                  <div
                    key={msg.id || idx}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] rounded-2xl p-4 shadow-sm flex flex-col gap-2 ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-none'
                        : 'bg-white border border-slate-150 text-slate-800 rounded-bl-none'
                    }`}>
                      {/* Message Author Header */}
                      <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-wider opacity-75">
                        <span className="flex items-center gap-1">
                          {msg.role === 'user' ? 'You' : 'Copilot Agent'}
                        </span>
                        <span>{msg.timestamp}</span>
                      </div>

                      {/* Message Content */}
                      <p className="text-xs sm:text-sm whitespace-pre-line leading-relaxed">
                        {msg.text}
                      </p>

                      {/* Display inline interactive suggestion block if returned in JSON pattern */}
                      {msg.suggestion && (
                        <div className="mt-3 p-3 rounded-xl border border-sky-100 bg-sky-50 text-slate-800 flex flex-col gap-2 shadow-sm">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-700">
                            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                            <span>AI Metadata Suggested:</span>
                          </div>
                          
                          <div className="text-[11px] space-y-1.5 font-mono text-slate-700 bg-white p-2.5 rounded-lg border border-slate-100 max-h-40 overflow-y-auto">
                            {msg.suggestion.title && (
                              <div>
                                <span className="text-indigo-600">title:</span> {msg.suggestion.title}
                              </div>
                            )}
                            {msg.suggestion.description && (
                              <div>
                                <span className="text-indigo-600">description:</span> {msg.suggestion.description}
                              </div>
                            )}
                            {msg.suggestion.keywords && (
                              <div>
                                <span className="text-indigo-600">keywords:</span> {msg.suggestion.keywords}
                              </div>
                            )}
                            {msg.suggestion.siteName && (
                              <div>
                                <span className="text-indigo-600">siteName:</span> {msg.suggestion.siteName}
                              </div>
                            )}
                            {msg.suggestion.imageAlt && (
                              <div>
                                <span className="text-indigo-600">imageAlt:</span> {msg.suggestion.imageAlt}
                              </div>
                            )}
                          </div>

                          <button
                            onClick={() => applyAiSuggestion(msg.suggestion)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-3 rounded-lg text-xs transition cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Apply Suggestions with 1-Click
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Loading state indicator */}
                {agentLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-slate-150 rounded-2xl rounded-bl-none p-4 shadow-sm flex items-center gap-2 max-w-[85%]">
                      <div className="flex gap-1.5">
                        <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" />
                      </div>
                      <span className="text-xs text-slate-500 font-medium">Gemini is reasoning and writing...</span>
                    </div>
                  </div>
                )}

                {/* Error Banner */}
                {agentError && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3.5 rounded-xl text-xs flex flex-col gap-2">
                    <div className="flex items-center gap-1.5 font-bold">
                      <AlertTriangle className="w-4 h-4 text-rose-500" />
                      <span>Request Error</span>
                    </div>
                    <p className="leading-relaxed font-semibold">{agentError}</p>
                  </div>
                )}
              </div>

              {/* Drawer Quick Action Prompts */}
              <div className="p-4 border-t border-slate-150 bg-slate-50 flex flex-col gap-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">
                  SEO Power Shortcuts
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => sendAgentMessage('', 'audit')}
                    disabled={agentLoading}
                    className="bg-white hover:bg-indigo-50 hover:border-indigo-200 border border-slate-200 disabled:opacity-50 text-slate-700 disabled:cursor-not-allowed py-1.5 px-3 rounded-xl text-xs font-semibold cursor-pointer transition flex items-center gap-1"
                  >
                    🔍 Audit Site tags
                  </button>
                  <button
                    onClick={() => sendAgentMessage('', 'suggest')}
                    disabled={agentLoading}
                    className="bg-white hover:bg-indigo-50 hover:border-indigo-200 border border-slate-200 disabled:opacity-50 text-slate-700 disabled:cursor-not-allowed py-1.5 px-3 rounded-xl text-xs font-semibold cursor-pointer transition flex items-center gap-1"
                  >
                    🧠 Brainstorm Meta
                  </button>
                  <button
                    onClick={() => sendAgentMessage('Craft a social share promotion script with hashtags for LinkedIn and Twitter promoting our domain.')}
                    disabled={agentLoading}
                    className="bg-white hover:bg-slate-100 border border-slate-200 disabled:opacity-50 text-slate-700 disabled:cursor-not-allowed py-1.5 px-3 rounded-xl text-xs font-semibold cursor-pointer transition flex items-center gap-1"
                  >
                    🚀 Write Social Posts
                  </button>
                </div>
              </div>

              {/* Drawer Input Field footer */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendAgentMessage(agentInput);
                }}
                className="p-4 border-t border-slate-150 bg-white flex items-center gap-2"
              >
                <input
                  type="text"
                  value={agentInput}
                  onChange={(e) => setAgentInput(e.target.value)}
                  disabled={agentLoading}
                  placeholder="Ask for custom sitemap, tags or descriptions..."
                  className="flex-1 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:bg-white rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none transition"
                />
                <button
                  type="submit"
                  disabled={!agentInput.trim() || agentLoading}
                  className="bg-indigo-650 hover:bg-indigo-700 disabled:bg-slate-100 disabled:text-slate-400 text-white h-10 w-10 flex items-center justify-center rounded-xl cursor-pointer transition shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
