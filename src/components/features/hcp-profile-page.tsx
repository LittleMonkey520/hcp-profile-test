"use client"

import * as React from "react"
import { UsersRound } from "lucide-react"
import { LucideSparklesFigma } from "@/components/zeta/assets/lucide-sparkles-figma"
import { ActionBar } from "@/components/zeta/buttons/action-bar"
import { Button } from "@/components/zeta/buttons/button"
import { Card, CardBody, CardHeader } from "@/components/zeta/cards/card"
import { CardLibraryStats } from "@/components/zeta/cards/card-library-stats"
import { ChartBarActive } from "@/components/zeta/data-display/chart-bar-active"
import { Checkbox } from "@/components/zeta/forms/checkbox"
import { Popover } from "@/components/zeta/menus/popover"
import { TabsBar } from "@/components/zeta/tabs/tabs-bar"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/shadcn/empty"

type AudienceId = "cardiology-list" | "oncology-list" | "endocrinology-list" | "neurology-list"
type TabId = "profile" | "marketing" | "content" | "location" | "crm"

interface Audience {
  id: AudienceId
  label: string
  description: string
  hcpCount: number
  specialties: number
  subSpecialties: number
}

interface DistributionDatum {
  label: string
  value: number
  fill: string
}

const audiences: readonly Audience[] = [
  { id: "cardiology-list", label: "Cardiology Priority HCPs", description: "Client list · Deciles available", hcpCount: 24680, specialties: 8, subSpecialties: 15 },
  { id: "oncology-list", label: "Oncology Treatment Initiators", description: "Client list · Deciles available", hcpCount: 21420, specialties: 9, subSpecialties: 16 },
  { id: "endocrinology-list", label: "Zeta Endocrinology Specialists", description: "Zeta NPI audience", hcpCount: 18260, specialties: 7, subSpecialties: 12 },
  { id: "neurology-list", label: "Zeta Neurology Specialists", description: "Zeta NPI audience", hcpCount: 16740, specialties: 7, subSpecialties: 13 },
]

const tabs = [
  { id: "profile", label: "HCP profile" },
  { id: "marketing", label: "Marketing" },
  { id: "content", label: "Content & TV" },
  { id: "location", label: "Location & commerce" },
  { id: "crm", label: "CRM comparison" },
] as const

const chartFills = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))", "hsl(var(--chart-6))"] as const

const reportData: Record<TabId, readonly { title: string; description: string; labels: readonly string[]; weights: readonly number[] }[]> = {
  profile: [
    { title: "Top specialties", description: "Primary classifications", labels: ["Cardiology", "Oncology", "Endocrinology", "Internal med.", "Neurology", "Family med."], weights: [26, 20, 16, 13, 10, 7] },
    { title: "Top sub-specialties", description: "Specialist classifications", labels: ["Interventional", "Medical oncology", "Diabetes", "Electrophysiology", "Hematology", "Movement"], weights: [22, 18, 15, 13, 11, 9] },
    { title: "Top states", description: "Validated NPI locations", labels: ["CA", "TX", "FL", "NY", "PA", "IL"], weights: [18, 15, 12, 10, 9, 8] },
  ],
  marketing: [
    { title: "Channel affinity", description: "Audience engagement index", labels: ["Display", "OLV", "CTV", "Linear", "Email", "Social"], weights: [25, 21, 18, 14, 13, 9] },
    { title: "Brand signals", description: "Planning overlap", labels: ["Brand prescribers", "Competitor overlap", "High propensity"], weights: [42, 33, 25] },
  ],
  content: [
    { title: "Reading interests", description: "Content engagement", labels: ["Clinical news", "Cardiovascular", "Oncology", "Health policy", "Research", "Technology"], weights: [24, 18, 15, 13, 11, 6] },
    { title: "TV interests", description: "Viewing signals", labels: ["News", "Sports", "Drama", "Documentary", "Business", "Comedy"], weights: [23, 19, 16, 13, 10, 8] },
  ],
  location: [
    { title: "Location categories", description: "Observed visitation", labels: ["Grocery", "Pharmacy", "Gyms", "Restaurants", "Healthcare", "Travel"], weights: [27, 24, 16, 14, 11, 8] },
    { title: "Commerce signals", description: "Purchase propensity", labels: ["Health", "Grocery", "Fitness", "Technology", "Travel", "Apparel"], weights: [25, 22, 18, 14, 12, 9] },
  ],
  crm: [
    { title: "Audience comparison", description: "Relative scale by selected audience", labels: ["Scale", "Specialties", "Sub-specialties"], weights: [50, 28, 22] },
  ],
}

function createDistribution(labels: readonly string[], weights: readonly number[], population: number): DistributionDatum[] {
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  return labels.map((label, index) => ({ label, value: Math.round(population * ((weights[index] ?? 1) / total)), fill: chartFills[index % chartFills.length] ?? chartFills[0] }))
}

interface AudiencePickerProps {
  id: string
  label: string
  selectedIds: readonly AudienceId[]
  onChange: (ids: AudienceId[]) => void
}

function AudiencePicker({ id, label, selectedIds, onChange }: AudiencePickerProps) {
  const names = audiences.filter((audience) => selectedIds.includes(audience.id)).map((audience) => audience.label)
  return (
    <div className="grid min-w-0 gap-1">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <Popover
        align="start"
        trigger={<span id={id} className="block max-w-full truncate text-left">{names.length > 0 ? names.join(", ") : "Select segment"}</span>}
        triggerButtonProps={{ variant: "outline", "aria-label": label, className: "w-full min-w-0 justify-start" }}
        className="w-80 gap-2"
      >
        <div className="grid gap-2">
          {audiences.map((audience) => (
            <Checkbox
              key={audience.id}
              id={`${id}-${audience.id}`}
              label={audience.label}
              description={audience.description}
              checked={selectedIds.includes(audience.id)}
              onCheckedChange={(checked) => onChange(checked === true ? [...selectedIds, audience.id] : selectedIds.filter((selectedId) => selectedId !== audience.id))}
            />
          ))}
        </div>
      </Popover>
    </div>
  )
}

interface ReportCardProps {
  title: string
  description: string
  data: readonly DistributionDatum[]
}

function ReportCard({ title, description, data }: ReportCardProps) {
  return (
    <Card>
      <CardHeader title={title} description={description} />
      <CardBody className="px-4 pb-4">
        <ChartBarActive data={[...data]} config={{ value: { label: "HCPs", color: "hsl(var(--chart-1))" } }} className="h-48 w-full" aria-label={`${title} distribution`} />
      </CardBody>
    </Card>
  )
}

export interface HcpProfilePageProps {}

export function HcpProfilePage({}: HcpProfilePageProps) {
  const [selectedIds, setSelectedIds] = React.useState<AudienceId[]>(["cardiology-list"])
  const [activeTab, setActiveTab] = React.useState<TabId>("profile")
  const selected = audiences.filter((audience) => selectedIds.includes(audience.id))
  const hcpCount = selected.reduce((sum, audience) => sum + audience.hcpCount, 0)
  const specialtyCount = Math.min(10, selected.reduce((sum, audience) => sum + audience.specialties, 0))
  const subSpecialtyCount = Math.min(18, selected.reduce((sum, audience) => sum + audience.subSpecialties, 0))
  const summary = selected.length > 1
    ? "The combined audience broadens specialist reach while retaining strong high-value channel overlap. Review each source independently in CRM comparison before activation."
    : selected[0]?.id === "endocrinology-list" || selected[0]?.id === "neurology-list"
      ? "This Zeta specialist audience offers immediate planning scale with strong digital and CTV reach."
      : "This validated client audience is concentrated in specialist care and ready for channel planning."

  if (selectedIds.length === 0) {
    return (
      <main className="mx-auto flex w-full max-w-7xl flex-col pb-4">
        <section className="min-h-96 py-6" aria-labelledby="audience-selection-heading">
          <Empty className="min-h-96 border border-border">
            <EmptyHeader className="w-full max-w-xl">
              <EmptyMedia variant="icon" aria-hidden="true"><UsersRound /></EmptyMedia>
              <EmptyTitle id="audience-selection-heading">No segment selected</EmptyTitle>
              <EmptyDescription>Select an audience to see its HCP profile</EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="max-w-md items-stretch text-left">
              <AudiencePicker id="segment-selection-start" label="Segment selection" selectedIds={selectedIds} onChange={setSelectedIds} />
            </EmptyContent>
          </Empty>
        </section>
      </main>
    )
  }

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-4 pb-4">
      <ActionBar
        types="Filter applied"
        button2={false}
        slot3={false}
        slot2={<div className="grid w-full gap-3 lg:grid-cols-3"><AudiencePicker id="segment-selection" label="Segment selection" selectedIds={selectedIds} onChange={setSelectedIds} /><div className="grid gap-1"><span className="text-xs font-medium text-muted-foreground">Decile selection</span><Button variant="outline" className="justify-start">All deciles</Button></div><div className="grid gap-1"><span className="text-xs font-medium text-muted-foreground">Individual HCP</span><Button variant="outline" className="justify-start">All HCPs</Button></div></div>}
        className="w-full [&_[data-slot=action-bar-main]]:hidden [&>[data-slot=separator]]:hidden"
      />
      <section className="grid gap-4">
        <Card aria-labelledby="ai-summary-heading" className="border-0 bg-[linear-gradient(to_right,hsl(var(--custom-signal-pink-ring)),hsl(var(--custom-signal-cyan-ring)),hsl(var(--custom-signal-orange-ring)))] p-px shadow-sm">
          <div className="flex flex-1 flex-col gap-4 rounded-[var(--radius-xl)] bg-card p-6"><div className="flex items-center gap-1"><LucideSparklesFigma className="size-4 shrink-0" /><h1 id="ai-summary-heading" className="text-base font-semibold leading-6 text-foreground">AI Summary</h1></div><p className="text-sm leading-5 text-foreground">{summary}</p></div>
        </Card>
        <div className="grid gap-4 lg:grid-cols-3">
          <CardLibraryStats className="w-full" headerProps={{ metric: { label: "HCP count", value: hcpCount.toLocaleString(), detail: "Validated NPIs" } }} />
          <CardLibraryStats className="w-full" headerProps={{ metric: { label: "Specialties", value: specialtyCount.toString(), detail: "Primary classifications" } }} />
          <CardLibraryStats className="w-full" headerProps={{ metric: { label: "Sub-specialties", value: subSpecialtyCount.toString(), detail: "Specialist classifications" } }} />
        </div>
      </section>
      <section aria-label="Intelligence reports" className="grid gap-4">
        <TabsBar tabs={tabs} activeTabId={activeTab} onTabChange={(id) => setActiveTab(id as TabId)} tabListLabel="HCP intelligence views" button={false} button2={false} button3={false} button4={false} button5={false} />
        <div role="tabpanel" aria-label={tabs.find((tab) => tab.id === activeTab)?.label} className="grid gap-4 lg:grid-cols-2">
          {reportData[activeTab].map((report) => <ReportCard key={report.title} title={report.title} description={report.description} data={createDistribution(report.labels, report.weights, hcpCount)} />)}
        </div>
      </section>
    </main>
  )
}
