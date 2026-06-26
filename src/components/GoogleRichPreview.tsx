import React, { useState } from 'react';
import { 
  Search, 
  Building, 
  Globe, 
  Phone, 
  Share2, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  FileCode, 
  Terminal, 
  ArrowRight,
  Sparkles,
  ExternalLink,
  Laptop,
  Smartphone
} from 'lucide-react';

interface GoogleRichPreviewProps {
  ogConfig: {
    title: string;
    description: string;
    url: string;
    siteName: string;
    imageUrl: string;
    keywords: string;
    type: string;
    twitterCard: string;
    htmlLang?: string;
  };
  websiteUrl: string;
  generatedJsonLd: string;
  enableOrgSchema: boolean;
  enableWebSchema: boolean;
  schemaOrgName: string;
  schemaWebName: string;
  schemaLogoUrl: string;
  schemaPhone: string;
  schemaSocials: string;
  schemaSitelinksSearch: boolean;
  checkPathIndexability: (path: string, ua: string) => { allowed: boolean; explanation: string };
  uiLang: 'en' | 'bn';
}

export const GoogleRichPreview: React.FC<GoogleRichPreviewProps> = ({
  ogConfig,
  websiteUrl,
  generatedJsonLd,
  enableOrgSchema,
  enableWebSchema,
  schemaOrgName,
  schemaWebName,
  schemaLogoUrl,
  schemaPhone,
  schemaSocials,
  schemaSitelinksSearch,
  checkPathIndexability,
  uiLang
}) => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [activePreviewSubTab, setActivePreviewSubTab] = useState<'serp' | 'properties' | 'raw-schema'>('serp');
  const [mockSearchQuery, setMockSearchQuery] = useState('');

  const formattedBaseUrl = websiteUrl.endsWith('/') ? websiteUrl.slice(0, -1) : websiteUrl;
  let simulatedPagePath = ogConfig.url || '/';
  if (!simulatedPagePath.startsWith('/')) {
    simulatedPagePath = '/' + simulatedPagePath;
  }
  const fullSimulatedUrl = `${formattedBaseUrl}${simulatedPagePath}`;

  // Analyze Crawl Permission
  const crawlStatus = checkPathIndexability(simulatedPagePath, '*');

  // Parse details
  const titleLength = ogConfig.title.length;
  const descLength = ogConfig.description.length;
  const isTitleIdeal = titleLength > 0 && titleLength <= 60;
  const isDescIdeal = descLength >= 40 && descLength <= 155;

  return (
    <div id="google-rich-preview-panel" className="bg-slate-900 text-slate-100 rounded-xl space-y-4">
      {/* Controls: Device Toggle + Details Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800 pb-3.5 gap-3">
        {/* Sub-tabs choices */}
        <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 self-stretch sm:self-auto">
          <button
            onClick={() => setActivePreviewSubTab('serp')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium font-sans cursor-pointer transition ${
              activePreviewSubTab === 'serp'
                ? 'bg-slate-800 text-emerald-400 font-bold border border-slate-700/50'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Search className="w-3.5 h-3.5 text-emerald-500" />
            <span>{uiLang === 'bn' ? 'সার্চ প্রিভিউ (SERP)' : 'SERP Snippet & Sitelinks'}</span>
          </button>
          <button
            onClick={() => setActivePreviewSubTab('properties')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium font-sans cursor-pointer transition ${
              activePreviewSubTab === 'properties'
                ? 'bg-slate-800 text-amber-400 font-bold border border-slate-700/50'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Building className="w-3.5 h-3.5 text-amber-500" />
            <span>{uiLang === 'bn' ? 'স্কিমা ভ্যালিডেটর' : 'Schema Properties'}</span>
          </button>
          <button
            onClick={() => setActivePreviewSubTab('raw-schema')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium font-sans cursor-pointer transition ${
              activePreviewSubTab === 'raw-schema'
                ? 'bg-slate-800 text-sky-400 font-bold border border-slate-700/50'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileCode className="w-3.5 h-3.5 text-sky-400" />
            <span>{uiLang === 'bn' ? 'র জেএসন (JSON-LD)' : 'Raw JSON-LD'}</span>
          </button>
        </div>

        {/* Device preview togglers */}
        <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 select-none">
          <button
            onClick={() => setDeviceMode('desktop')}
            title="Desktop Google Search View"
            className={`p-1.5 rounded-md transition cursor-pointer ${
              deviceMode === 'desktop' ? 'bg-slate-800 text-sky-400' : 'text-slate-500 hover:text-slate-350'
            }`}
          >
            <Laptop className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeviceMode('mobile')}
            title="Mobile Google Search View"
            className={`p-1.5 rounded-md transition cursor-pointer ${
              deviceMode === 'mobile' ? 'bg-slate-800 text-sky-400' : 'text-slate-500 hover:text-slate-350'
            }`}
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>
      </div>

      {activePreviewSubTab === 'serp' && (
        <div className="space-y-4">
          {/* Real-time Googlebot Indexability Check Badge */}
          <div className={`p-3 rounded-lg border ${
            crawlStatus.allowed 
              ? 'bg-emerald-950/40 border-emerald-900/60 text-emerald-300' 
              : 'bg-rose-950/40 border-rose-900/60 text-rose-300'
          } flex items-start gap-2.5 text-xs`}>
            {crawlStatus.allowed ? (
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4.5 h-4.5 text-rose-400 shrink-0 mt-0.5" />
            )}
            <div>
              <div className="font-bold">
                {crawlStatus.allowed 
                  ? (uiLang === 'bn' ? 'ক্রলযোগ্য (গুগল ইনডেক্স অনুমোদিত)' : 'Crawlable - Google Bot is Allowed to Index') 
                  : (uiLang === 'bn' ? 'ব্লকড (গুগল ইনডেক্স বাধাগ্রস্ত)' : 'Blocked - Googlebot Indexing Prevented by robots.txt')}
              </div>
              <p className="opacity-80 mt-0.5 font-mono text-[10px] break-all leading-relaxed">
                {crawlStatus.explanation}
              </p>
            </div>
          </div>

          {/* Google SERP Card Wrapper */}
          <div className="bg-white text-slate-900 p-5 rounded-xl border border-slate-200 shadow-sm font-sans transition-all">
            <div className={`mx-auto ${deviceMode === 'mobile' ? 'max-w-[400px] border-x border-dashed border-slate-100 px-3' : 'max-w-full'}`}>
              
              {/* Site Icon / URL Breadcrumbs */}
              <div className="flex items-center gap-2.5 mb-1 bg-transparent">
                <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 text-[#1a0dab] shrink-0 font-bold text-xs select-none">
                  {schemaLogoUrl ? (
                    <img src={schemaLogoUrl} alt="Logo" className="w-4 h-4 rounded-full object-contain" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
                  ) : (
                    <Globe className="w-3.5 h-3.5 text-[#1a0dab]" />
                  )}
                </div>
                <div className="flex flex-col leading-tight min-w-0">
                  <span className="text-xs font-semibold text-[#202124] truncate antialiased">
                    {schemaWebName || ogConfig.siteName || 'TFS Bangladesh'}
                  </span>
                  <span className="text-[11px] text-slate-500 truncate font-mono tracking-tight">
                    {fullSimulatedUrl}
                  </span>
                </div>
              </div>

              {/* Title & snippet */}
              <div className="space-y-1.5 mt-2">
                <h4 className="text-[19px] sm:text-[20px] leading-snug text-[#1a0dab] font-sans font-normal hover:underline cursor-pointer select-none">
                  {ogConfig.title || (uiLang === 'bn' ? 'শিরোনামহীন পৃষ্ঠা' : 'Untitled Document')}
                </h4>
                <p className="text-[13px] sm:text-[14px] text-[#4d5156] leading-relaxed max-w-[650px] font-sans break-words whitespace-pre-wrap select-text">
                  {ogConfig.description || (uiLang === 'bn' ? 'গুগল সার্চে আপনার সাইট কেমন দেখাবে তা পরীক্ষা করতে উপরে একটি ওয়েবসাইটের বর্ণনা এবং ওজি মেটাডেটা প্রদান করুন।' : 'Provide structured meta details in the setup to view a complete simulated Google Search snippet illustration ready for ranking.')}
                </p>
              </div>

              {/* Google Sitelinks Search Box Mockup */}
              {enableWebSchema && schemaSitelinksSearch && (
                <div className="mt-4 p-3 bg-slate-50 border border-slate-150 rounded-lg max-w-[500px]">
                  <div className="flex items-center gap-2 mb-2 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    <Sparkles className="w-3 h-3 text-emerald-500" />
                    <span>Google Sitelinks Search Box Enabled</span>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      disabled
                      placeholder={uiLang === 'bn' ? `${schemaWebName || ogConfig.siteName || 'সাইটে'} অনুসন্ধান করুন...` : `Search ${schemaWebName || ogConfig.siteName || 'site'}...`}
                      className="w-full bg-white border border-slate-250 rounded-full py-1.5 pl-8 pr-4 text-xs focus:outline-none text-slate-700 italic select-none"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  </div>
                  <div className="text-[9px] text-slate-400 font-mono mt-1 px-1">
                    searchAction template: <span className="text-sky-700 font-semibold">{formattedBaseUrl}?q=&#123;search_term_string&#125;</span>
                  </div>
                </div>
              )}

              {/* Google Knowledge Graph / Org Rich Card Mockup */}
              {enableOrgSchema && (
                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold leading-none">
                    <Building className="w-3.5 h-3.5 text-amber-500" />
                    <span>Schema Knowledge graph preview</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-150 p-3 rounded-lg flex flex-col gap-2 text-xs text-slate-700">
                    <div className="flex items-center gap-2.5">
                      {schemaLogoUrl ? (
                        <img 
                          referrerPolicy="no-referrer"
                          src={schemaLogoUrl} 
                          alt="Org brand" 
                          className="w-10 h-10 object-contain rounded border border-slate-200 bg-white"
                          onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=80&q=80"; }} 
                        />
                      ) : (
                        <div className="w-10 h-10 bg-indigo-50 border border-indigo-150 text-indigo-600 rounded flex items-center justify-center font-bold">
                          {schemaOrgName?.substring(0, 2).toUpperCase() || "OR"}
                        </div>
                      )}
                      <div>
                        <h5 className="font-bold text-slate-900 text-sm">{schemaOrgName || 'Organization Name'}</h5>
                        <p className="text-[10px] text-slate-550 truncate font-mono">{websiteUrl}</p>
                      </div>
                    </div>
                    {schemaPhone && (
                      <div className="flex items-center gap-2 text-[11px] text-slate-600 border-t border-slate-200/60 pt-2">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        <span>Corporate Contact: <strong className="text-slate-800">{schemaPhone}</strong></span>
                      </div>
                    )}
                    {schemaSocials && (
                      <div className="flex items-center gap-2 text-[11px] text-slate-600 border-t border-slate-200/60 pt-2">
                        <Share2 className="w-3.5 h-3.5 text-slate-400" />
                        <span className="truncate">Social profiles: <code className="text-slate-850 font-mono text-[10px]">{schemaSocials}</code></span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Standards & Metatag Audit Checklist Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[10px] font-bold uppercase text-slate-400">SEO Meta Tag Metrics</div>
              <ul className="space-y-1.5 text-xs">
                <li className="flex items-center justify-between">
                  <span>Page Title Length</span>
                  <span className={`font-mono font-bold ${isTitleIdeal ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {titleLength} chars (ideal ≤ 60)
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Description Length</span>
                  <span className={`font-mono font-bold ${isDescIdeal ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {descLength} chars (ideal 40-155)
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Keywords count</span>
                  <span className="text-slate-350 font-mono">
                    {ogConfig.keywords ? ogConfig.keywords.split(',').length : 0} tags
                  </span>
                </li>
              </ul>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[10px] font-bold uppercase text-slate-400">Integrated Microformats</div>
              <ul className="space-y-1.5 text-xs">
                <li className="flex items-center justify-between">
                  <span>Twitter Card Protocol</span>
                  <span className="text-slate-350 font-mono font-bold uppercase">{ogConfig.twitterCard}</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Meta Content Type</span>
                  <span className="text-slate-350 font-mono font-bold">{ogConfig.type}</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>JSON-LD Schemas</span>
                  <span className="text-amber-400 font-mono font-bold">
                    {[enableOrgSchema && 'Organization', enableWebSchema && 'WebSite'].filter(Boolean).join(', ') || 'None'}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {activePreviewSubTab === 'properties' && (
        <div className="p-4 bg-slate-950 rounded-xl border border-slate-850 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold uppercase text-amber-400 tracking-wider flex items-center gap-1.5">
              <Building className="w-4 h-4 text-amber-500" />
              <span>Structured Schema Verification</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono">
              Status: {[enableOrgSchema, enableWebSchema].filter(Boolean).length} Active Entities
            </span>
          </div>

          <div className="space-y-3.5 text-xs">
            {enableOrgSchema ? (
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span>schema.org/Organization</span>
                  </span>
                  <span className="bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded text-[10px] font-mono border border-emerald-500/30">Verified</span>
                </div>
                <div className="grid grid-cols-3 gap-2 font-mono text-[11px] pt-1">
                  <div className="text-slate-450 text-[10px]">@type</div>
                  <div className="col-span-2 text-slate-200">Organization</div>

                  <div className="text-slate-450 text-[10px]">name</div>
                  <div className="col-span-2 text-slate-200">{schemaOrgName || 'TFS Bangladesh'}</div>

                  <div className="text-slate-450 text-[10px]">url</div>
                  <div className="col-span-2 text-sky-400 break-all">{websiteUrl}</div>

                  <div className="text-slate-450 text-[10px]">logo</div>
                  <div className="col-span-2 text-slate-200 truncate">{schemaLogoUrl || '[Default Theme placeholder]'}</div>

                  <div className="text-slate-450 text-[10px]">telephone</div>
                  <div className="col-span-2 text-slate-200">{schemaPhone || '[Not Provided]'}</div>

                  <div className="text-slate-450 text-[10px]">sameAs</div>
                  <div className="col-span-2 text-slate-200 truncate">{schemaSocials || '[Not Provided]'}</div>
                </div>
              </div>
            ) : (
              <div className="p-3 bg-slate-900/40 border border-dashed border-slate-800 rounded-lg text-slate-500 italic text-center">
                Organization schema is disabled. Toggle Schema on the left panel to declare company properties.
              </div>
            )}

            {enableWebSchema ? (
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span>schema.org/WebSite</span>
                  </span>
                  <span className="bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded text-[10px] font-mono border border-emerald-500/30">Verified</span>
                </div>
                <div className="grid grid-cols-3 gap-2 font-mono text-[11px] pt-1">
                  <div className="text-slate-450 text-[10px]">@type</div>
                  <div className="col-span-2 text-slate-200">WebSite</div>

                  <div className="text-slate-450 text-[10px]">name</div>
                  <div className="col-span-2 text-slate-200">{schemaWebName || 'TFS Bangladesh'}</div>

                  <div className="text-slate-450 text-[10px]">url</div>
                  <div className="col-span-2 text-sky-400 break-all">{websiteUrl}</div>

                  <div className="text-slate-450 text-[10px]">sitelinksSearch</div>
                  <div className="col-span-2 text-slate-200">
                    {schemaSitelinksSearch ? (
                      <span className="text-emerald-400">Enabled (PotentialAction search entry active)</span>
                    ) : (
                      <span className="text-slate-450">Disabled</span>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-3 bg-slate-900/40 border border-dashed border-slate-800 rounded-lg text-slate-500 italic text-center">
                WebSite schema is disabled. Toggle schema settings to construct sitelinks queries.
              </div>
            )}
          </div>
        </div>
      )}

      {activePreviewSubTab === 'raw-schema' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono px-1">
            <span>JSON-LD Output Schema (Injectable script block)</span>
            <span className="text-amber-500">{generatedJsonLd ? `${generatedJsonLd.length} Bytes` : '0 Bytes'}</span>
          </div>
          {generatedJsonLd ? (
            <pre className="p-4 bg-slate-950 rounded-xl border border-slate-850 text-[12px] font-mono leading-relaxed text-amber-300 overflow-x-auto max-h-[290px] scrollbar-thin">
              {generatedJsonLd}
            </pre>
          ) : (
            <div className="p-10 text-center bg-slate-950 rounded-xl border border-dashed border-slate-800 text-slate-500">
              <Terminal className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-xs">No schema markup generated yet. Toggle the WebSite or Organization schemas in the "OG & X Cards" panel to automatically compound structured semantic data!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
