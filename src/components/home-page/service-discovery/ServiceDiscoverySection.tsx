"use client";

import React, { useState, useMemo } from "react";
import { SERVICES_CATALOG, CORE_FIELDS, ServiceItem } from "../data/mock-data";
import { SearchBar } from "./SearchBar";
import { CategoryFilter, CategoryFilterType } from "./CategoryFilter";
import { ServiceCard } from "./ServiceCard";
import { ServiceDetailModal } from "./ServiceDetailModal";
import { Sparkles, SlidersHorizontal, PlusCircle, ArrowRight, Layers } from "lucide-react";
import { IconHelper } from "../ui/IconHelper";

interface ServiceDiscoverySectionProps {
  onGetStarted: (service?: ServiceItem) => void;
  onOpenCustomRequest: () => void;
}

export function ServiceDiscoverySection({
  onGetStarted,
  onOpenCustomRequest,
}: ServiceDiscoverySectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilterType>("All");
  const [sortBy, setSortBy] = useState<"recommended" | "title">("recommended");
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  // Compute category counts across the 7 fields
  const counts = useMemo(() => {
    const map: Record<CategoryFilterType, number> = {
      All: SERVICES_CATALOG.length,
      "Web Development": 0,
      Cybersecurity: 0,
      IoT: 0,
      Robotics: 0,
      ML: 0,
      AI: 0,
      Hardware: 0,
    };

    SERVICES_CATALOG.forEach((item) => {
      if (map[item.category] !== undefined) {
        map[item.category]++;
      }
    });

    return map;
  }, []);

  // Find active field meta if a specific field is selected
  const activeFieldMeta = useMemo(() => {
    if (selectedCategory === "All") return null;
    return CORE_FIELDS.find((f) => f.category === selectedCategory) || null;
  }, [selectedCategory]);

  // Filtered and sorted services
  const filteredServices = useMemo(() => {
    return SERVICES_CATALOG.filter((service) => {
      // Category match
      const categoryMatch =
        selectedCategory === "All" || service.category === selectedCategory;

      // Search match
      const q = searchQuery.toLowerCase().trim();
      if (!q) return categoryMatch;

      const titleMatch = service.title.toLowerCase().includes(q);
      const descMatch = service.short_description.toLowerCase().includes(q);
      const tagMatch = service.tags.some((t) => t.toLowerCase().includes(q));
      const deliverableMatch = service.deliverables.some((d) =>
        d.toLowerCase().includes(q)
      );
      const techMatch = service.tech_stack.some((ts) =>
        ts.toLowerCase().includes(q)
      );

      return (
        categoryMatch &&
        (titleMatch || descMatch || tagMatch || deliverableMatch || techMatch)
      );
    }).sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      // recommended: popular / featured first
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });
  }, [searchQuery, selectedCategory, sortBy]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
  };

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="fields" className="py-20 md:py-24 bg-slate-50/60 border-t border-slate-200/80">
      <div className="container-custom space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#e4e4e7] text-[#171717] border border-[#d4d4d8] text-xs font-bold font-mono">
              <Layers className="h-3.5 w-3.5 text-[#52525b]" />
              The 7 Core Disciplines
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717]">
              Technology Disciplines & Capabilities
            </h2>
            <p className="text-base text-slate-600">
              Every technical initiative at The NextTechGen Foundation is unified under 7 core fields — eliminating vendor sprawl and bridging software to physical IoT and robotics.
            </p>
          </div>

          {/* Quick Custom Request Shortcut */}
          <button
            onClick={onOpenCustomRequest}
            className="self-start md:self-auto px-6 py-2.5 bg-white hover:bg-[#e4e4e7]/30 text-[#171717] text-xs font-bold rounded-full border border-[#e4e4e7] shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
          >
            <PlusCircle className="h-4 w-4 text-[#52525b]" />
            <span>Request Custom Solution</span>
          </button>
        </div>

        {/* Discovery Controls: Search & Category Filter */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-6">
          {/* Search bar */}
          <SearchBar
            query={searchQuery}
            onQueryChange={setSearchQuery}
            onSelectSuggestion={(sugg) => setSearchQuery(sugg)}
          />

          {/* Category Filter Pills & Sort options */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-slate-100">
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              counts={counts}
            />

            {/* Sort Control */}
            <div className="flex items-center gap-2 self-end lg:self-center shrink-0 text-xs text-slate-600">
              <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
              <span className="font-medium">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "recommended" | "title")}
                className="bg-slate-50 border border-[#e4e4e7] text-[#171717] rounded-full px-3 py-1 text-xs font-semibold focus:outline-none focus:border-[#52525b]"
              >
                <option value="recommended">Featured First</option>
                <option value="title">Alphabetical (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Field Highlight Banner when a specific field is filtered */}
        {activeFieldMeta && (
          <div className="p-6 rounded-3xl border border-[#e4e4e7] bg-gradient-to-r from-white via-slate-50 to-[#e4e4e7]/30 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-2xl ${activeFieldMeta.accentColor.bg} ${activeFieldMeta.accentColor.text} shrink-0`}>
                <IconHelper name={activeFieldMeta.iconName} className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-lg font-bold text-[#171717]">{activeFieldMeta.name}</h3>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#e4e4e7] text-[#171717] border border-[#d4d4d8] font-mono">
                    Target Market: {activeFieldMeta.targetMarket.region}
                  </span>
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${activeFieldMeta.accentColor.badge}`}>
                    {activeFieldMeta.stats.value}
                  </span>
                </div>
                <p className="text-xs text-slate-600 max-w-2xl">{activeFieldMeta.description}</p>
                <div className="text-[11px] text-slate-600 bg-white/80 p-3 rounded-2xl border border-[#e4e4e7] max-w-2xl space-y-1 mt-1">
                  <p>
                    <strong className="text-[#171717]">Target Audience Focus: </strong>
                    <span>{activeFieldMeta.targetMarket.focus}</span>
                  </p>
                  <p className="text-slate-500">
                    <strong className="text-slate-700">Strategic Regional Value: </strong>
                    <span>{activeFieldMeta.targetMarket.strategicValue}</span>
                  </p>
                </div>
                <p className="text-[11px] text-[#52525b] font-medium pt-1 font-mono">
                  💡 <span className="font-semibold text-[#171717]">IoT & System Link:</span> {activeFieldMeta.bridgeToIoT}
                </p>
              </div>
            </div>

            <button
              onClick={scrollToProjects}
              className="shrink-0 px-6 py-2.5 bg-[#171717] hover:bg-[#0a0a0a] text-white text-xs font-bold rounded-full transition-colors flex items-center gap-2 cursor-pointer shadow-sm shadow-[#171717]/20 self-start md:self-center"
            >
              <span>See Hosted Projects in {activeFieldMeta.shortTitle}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#d4d4d8]" />
            </button>
          </div>
        )}

        {/* Results Metadata */}
        <div className="flex items-center justify-between text-xs text-slate-500 px-1 font-mono">
          <span>
            Showing <strong className="text-[#171717] font-semibold">{filteredServices.length}</strong> of{" "}
            <strong className="text-[#171717] font-semibold">{SERVICES_CATALOG.length}</strong> sub-disciplines
            {selectedCategory !== "All" && ` under ${selectedCategory}`}
            {searchQuery && ` matching "${searchQuery}"`}
          </span>

          {(searchQuery || selectedCategory !== "All") && (
            <button
              onClick={handleClearFilters}
              className="text-[#52525b] font-bold hover:underline cursor-pointer"
            >
              Show all 7 fields
            </button>
          )}
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onLearnMore={(svc) => setActiveModalService(svc)}
                onGetStarted={(svc) => onGetStarted(svc)}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-3xl border border-dashed border-[#e4e4e7] p-12 text-center max-w-lg mx-auto space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#e4e4e7]/30 text-[#171717] mx-auto flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-[#52525b]" />
            </div>
            <h3 className="text-lg font-bold text-[#171717]">
              No matching capabilities found
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              We couldn&apos;t find a discipline matching &ldquo;{searchQuery}&rdquo;. You can submit a custom project request or reset your filters.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={handleClearFilters}
                className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-full transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
              <button
                onClick={onOpenCustomRequest}
                className="px-6 py-2 bg-[#171717] hover:bg-[#0a0a0a] text-white text-xs font-bold rounded-full transition-colors cursor-pointer shadow-sm shadow-[#171717]/20"
              >
                Submit Custom Request
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={activeModalService}
        onClose={() => setActiveModalService(null)}
        onGetStarted={(svc) => onGetStarted(svc)}
      />
    </section>
  );
}
