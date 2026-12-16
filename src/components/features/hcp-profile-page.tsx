"use client"

import * as React from "react"
import { ChevronDown, UsersRound } from "lucide-react"
import { Label, Line, LineChart, Pie, PieChart, XAxis, YAxis } from "recharts"
import { LucideSparklesFigma } from "@/components/zeta/assets/lucide-sparkles-figma"
import { ActionBar } from "@/components/zeta/buttons/action-bar"
import { Button } from "@/components/zeta/buttons/button"
import { Card, CardBody, CardHeader } from "@/components/zeta/cards/card"
import { CardLibraryStats } from "@/components/zeta/cards/card-library-stats"
import { ChartBarActive } from "@/components/zeta/data-display/chart-bar-active"
import { Checkbox } from "@/components/zeta/forms/checkbox"
import { Popover } from "@/components/zeta/menus/popover"
import { TabsBar } from "@/components/zeta/tabs/tabs-bar"
import { ChartContainer } from "@/components/shadcn/chart"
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
const chartFillClasses = ["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5", "bg-chart-6"] as const

const providerComposition = [
  { label: "Cardiology", value: 35, fill: "hsl(var(--chart-1))" },
  { label: "Internal medicine", value: 20, fill: "hsl(var(--chart-2))" },
  { label: "Family medicine", value: 15, fill: "hsl(var(--chart-3))" },
  { label: "Neurology", value: 11, fill: "hsl(var(--chart-4))" },
  { label: "Endocrinology", value: 10, fill: "hsl(var(--chart-5))" },
  { label: "Remaining categories", value: 9, fill: "hsl(var(--chart-6))" },
] as const

const payerMix = [
  { label: "Meridian Health", value: 45, fill: "hsl(var(--chart-1))" },
  { label: "Harbor Health", value: 30, fill: "hsl(var(--chart-2))" },
  { label: "Summit Health", value: 15, fill: "hsl(var(--chart-3))" },
  { label: "Other / unknown", value: 10, fill: "hsl(var(--muted))" },
] as const

const trendData = [
  { week: "W1", competitive: 66, newToBrand: 31 }, { week: "W2", competitive: 53, newToBrand: 35 },
  { week: "W3", competitive: 58, newToBrand: 42 }, { week: "W4", competitive: 55, newToBrand: 47 },
  { week: "W5", competitive: 72, newToBrand: 39 }, { week: "W6", competitive: 81, newToBrand: 45 },
  { week: "W7", competitive: 77, newToBrand: 41 }, { week: "W8", competitive: 83, newToBrand: 32 },
  { week: "W9", competitive: 61, newToBrand: 38 }, { week: "W10", competitive: 57, newToBrand: 42 },
  { week: "W11", competitive: 63, newToBrand: 36 }, { week: "W12", competitive: 78, newToBrand: 31 },
] as const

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
        trigger={<span id={id} className="flex min-w-0 w-full items-center justify-between gap-2 text-left"><span className="min-w-0 truncate">{names.length > 0 ? names.join(", ") : "Select segment"}</span><ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" /></span>}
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

interface DonutCardProps {
  title: string
  description: string
  data: readonly DistributionDatum[]
  centerValue: string
  centerLabel: string
}

function DonutCard({ title, description, data, centerValue, centerLabel }: DonutCardProps) {
  return (
    <Card>
      <CardHeader title={title} description={description} />
      <CardBody className="grid gap-4 px-4 pb-4 lg:grid-cols-2">
        <ChartContainer config={{ value: { label: title, color: "hsl(var(--chart-1))" } }} className="h-56 w-full" aria-label={title}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="label" innerRadius="58%" outerRadius="86%" stroke="hsl(var(--card))">
              <Label position="center" content={({ viewBox }) => {
                if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox)) return null
                return <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle"><tspan className="fill-foreground text-2xl font-semibold">{centerValue}</tspan><tspan x={viewBox.cx} dy="1.5em" className="fill-muted-foreground text-xs">{centerLabel}</tspan></text>
              }} />
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="grid content-center gap-2">
          {data.map((item, index) => <div key={item.label} className="flex items-center justify-between gap-2 text-sm"><span className="flex items-center gap-2 text-muted-foreground"><span className={`size-2 rounded-[var(--radius-full)] ${chartFillClasses[index % chartFillClasses.length] ?? chartFillClasses[0]}`} />{item.label}</span><span className="font-medium text-foreground">{item.value}%</span></div>)}
        </div>
      </CardBody>
    </Card>
  )
}

interface TrendCardProps {
  title: string
  description: string
  series: "competitive" | "newToBrand"
}

function TrendCard({ title, description, series }: TrendCardProps) {
  return (
    <Card>
      <CardHeader title={title} description={description} />
      <CardBody className="px-4 pb-4">
        <ChartContainer config={{ [series]: { label: title, color: "hsl(var(--chart-1))" } }} className="h-52 w-full" aria-label={title}>
          <LineChart data={trendData} margin={{ left: 8, right: 8, top: 8, bottom: 0 }}>
            <XAxis dataKey="week" hide />
            <YAxis hide domain={[0, 100]} />
            <Line type="monotone" dataKey={series} stroke="var(--color-competitive, var(--color-newToBrand))" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
        <div className="flex justify-between text-xs text-muted-foreground"><span>12 weeks ago</span><span>Latest week</span></div>
      </CardBody>
    </Card>
  )
}

interface MetricCardProps {
  label: string
  value: string
  detail: string
}

function MetricCard({ label, value, detail }: MetricCardProps) {
  return <Card><CardBody className="grid gap-1"><span className="text-sm font-medium text-muted-foreground">{label}</span><span className="text-2xl font-semibold text-foreground">{value}</span><span className="text-xs text-muted-foreground">{detail}</span></CardBody></Card>
}

function ProfileInsights({ hcpCount }: { hcpCount: number }) {
  return (
    <div className="grid gap-4">
      <div><h2 className="text-lg font-semibold text-foreground">Audience at a glance</h2><p className="text-sm text-muted-foreground">A view of specialty, location, and practice across the selected audience.</p></div>
      <div className="grid gap-4 xl:grid-cols-3">
        <DonutCard title="Provider composition" description="Distribution of validated HCPs" data={providerComposition} centerValue={hcpCount.toLocaleString()} centerLabel="HCPs" />
        <ReportCard title="Geographic footprint" description="HCP concentration by state" data={createDistribution(["Illinois", "Texas", "Ohio", "California", "Florida", "New York"], [20, 18, 15, 14, 12, 10], hcpCount)} />
        <div className="grid gap-4"><Card><CardHeader title="Practice context" description="Care settings represented" /><CardBody className="grid gap-3 px-4 pb-4 text-sm"><div className="flex justify-between"><span>Group practice</span><span className="font-medium">26%</span></div><div className="flex justify-between"><span>Hospital / health system</span><span className="font-medium">26%</span></div><div className="flex justify-between"><span>Academic medical center</span><span className="font-medium">24%</span></div></CardBody></Card><Card><CardHeader title="Clinical context" description="Brand & competitor intelligence" /><CardBody className="px-4 pb-4 text-sm text-muted-foreground">Prescribing and competitor insights appear when approved data is available.</CardBody></Card></div>
      </div>
    </div>
  )
}

function MarketingInsights() {
  return <div className="grid gap-4"><div><h2 className="text-lg font-semibold text-foreground">Prescribing behavior & trends</h2><p className="text-sm text-muted-foreground">Illustrative reference sample · last 12 months</p></div><div className="grid gap-4 lg:grid-cols-4"><MetricCard label="Mounjaro prescriptions" value="149,732" detail="Simulated total TRx · 12 months" /><MetricCard label="Diabetes category prescriptions" value="345,864" detail="Mounjaro and simulated competitors" /><MetricCard label="Competitive therapy patients" value="68,590" detail="Simulated unique patients" /><MetricCard label="NRx : TRx ratio" value="16%" detail="New-to-brand Rx divided by Mounjaro TRx" /></div><div className="grid gap-4 lg:grid-cols-2"><TrendCard title="Competitive TRx" description="Example weekly trend · 12 months" series="competitive" /><TrendCard title="NRx · New to brand" description="Example weekly trend · 12 months" series="newToBrand" /></div><div className="grid gap-4 lg:grid-cols-2"><DonutCard title="Payer mix" description="Illustrative claim share by insurance company" data={payerMix} centerValue="100" centerLabel="percent" /><Card><CardHeader title="Brand loyalty" description="Illustrative, mutually exclusive sample classifications" /><CardBody className="grid gap-3 px-4 pb-4 lg:grid-cols-3"><MetricCard label="Prescribe more" value="885" detail="than other diabetes brands" /><MetricCard label="Switched" value="58" detail="to Mounjaro after another therapy" /><MetricCard label="Stopped" value="57" detail="Mounjaro and switched therapy" /></CardBody></Card></div></div>
}

function TabInsights({ activeTab, hcpCount }: { activeTab: TabId; hcpCount: number }) {
  if (activeTab === "profile") return <ProfileInsights hcpCount={hcpCount} />
  if (activeTab === "marketing") return <MarketingInsights />
  return <div className="grid gap-4 lg:grid-cols-2">{reportData[activeTab].map((report) => <ReportCard key={report.title} title={report.title} description={report.description} data={createDistribution(report.labels, report.weights, hcpCount)} />)}</div>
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
        slot2={<div className="grid w-full gap-3 lg:grid-cols-3"><AudiencePicker id="segment-selection" label="Segment selection" selectedIds={selectedIds} onChange={setSelectedIds} /><div className="grid gap-1"><span className="text-xs font-medium text-muted-foreground">Decile selection</span><Button variant="outline" className="justify-between"><span>All deciles</span><ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" /></Button></div><div className="grid gap-1"><span className="text-xs font-medium text-muted-foreground">Individual HCP</span><Button variant="outline" className="justify-between"><span>All HCPs</span><ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" /></Button></div></div>}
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
        <div role="tabpanel" aria-label={tabs.find((tab) => tab.id === activeTab)?.label}><TabInsights activeTab={activeTab} hcpCount={hcpCount} /></div>
      </section>
    </main>
  )
}
