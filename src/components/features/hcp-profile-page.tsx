"use client"

import * as React from "react"
import { scaleQuantize } from "d3"
import { ChevronDown, PieChart as PieChartIcon, UsersRound } from "lucide-react"
import { Label, Line, LineChart, Pie, PieChart, XAxis, YAxis } from "recharts"
import { LucideSparklesFigma } from "@/components/zeta/assets/lucide-sparkles-figma"
import { ActionBar } from "@/components/zeta/buttons/action-bar"
import { Button } from "@/components/zeta/buttons/button"
import { Card, CardBody, CardHeader } from "@/components/zeta/cards/card"
import { CardLibraryStats } from "@/components/zeta/cards/card-library-stats"
import { ChartBarActive } from "@/components/zeta/data-display/chart-bar-active"
import { Table, type ColumnDef } from "@/components/zeta/data-display/table"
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

interface CompositionDatum extends DistributionDatum {
  count: number
  percentage: string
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
  { label: "Cardiology", value: 35, count: 250, percentage: "35.2%", fill: "hsl(var(--chart-1))" },
  { label: "Internal medicine", value: 20, count: 142, percentage: "20.0%", fill: "hsl(var(--chart-2))" },
  { label: "Family medicine", value: 15, count: 108, percentage: "15.2%", fill: "hsl(var(--chart-3))" },
  { label: "Neurology", value: 11, count: 75, percentage: "10.6%", fill: "hsl(var(--chart-4))" },
  { label: "Endocrinology", value: 10, count: 68, percentage: "9.6%", fill: "hsl(var(--chart-5))" },
  { label: "Remaining categories", value: 9, count: 67, percentage: "9.4%", fill: "hsl(var(--chart-6))" },
] as const satisfies readonly CompositionDatum[]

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

const stateTiles = [
  ["WA", 0, 0], ["MT", 2, 0], ["ND", 4, 0], ["MN", 5, 0], ["WI", 6, 0], ["MI", 7, 0], ["VT", 10, 0], ["NH", 11, 0], ["ME", 12, 0],
  ["OR", 0, 1], ["ID", 1, 1], ["WY", 3, 1], ["SD", 4, 1], ["IA", 5, 1], ["IL", 6, 1], ["IN", 7, 1], ["OH", 8, 1], ["PA", 9, 1], ["NY", 10, 1], ["MA", 11, 1],
  ["CA", 0, 2], ["NV", 1, 2], ["UT", 2, 2], ["CO", 3, 2], ["NE", 4, 2], ["MO", 5, 2], ["AR", 6, 2], ["KY", 7, 2], ["WV", 8, 2], ["VA", 9, 2], ["MD", 10, 2], ["NJ", 11, 2], ["CT", 12, 2], ["RI", 13, 2],
  ["AZ", 1, 3], ["NM", 2, 3], ["KS", 4, 3], ["OK", 5, 3], ["LA", 6, 3], ["TN", 7, 3], ["MS", 8, 3], ["AL", 9, 3], ["GA", 10, 3], ["SC", 11, 3], ["NC", 12, 3],
  ["TX", 4, 4], ["FL", 10, 4], ["AK", 0, 5], ["HI", 1, 5],
] as const

const stateCounts: Readonly<Record<string, number>> = {
  AL: 1890, AK: 230, AR: 1210, AZ: 3580, CA: 5960, CO: 2140, CT: 1440, DE: 480, FL: 4250, GA: 3120, HI: 610, IA: 990, ID: 670, IL: 4820, IN: 2530, KS: 940, KY: 1430, LA: 1560, MA: 2760, MD: 2290, ME: 530, MI: 3380, MN: 2180, MO: 2100, MS: 920, MT: 390, NC: 3490, ND: 330, NE: 680, NH: 620, NJ: 3360, NM: 720, NV: 1090, NY: 5380, OH: 4120, OK: 1260, OR: 1550, PA: 3960, RI: 430, SC: 1890, SD: 350, TN: 2650, TX: 5240, UT: 1050, VA: 2900, VT: 290, WA: 2670, WI: 2260, WV: 540, WY: 210,
}

const stateColor = scaleQuantize<string>().domain([0, 6000]).range(["hsl(var(--muted))", "hsl(var(--chart-5))", "hsl(var(--chart-4))", "hsl(var(--chart-2))", "hsl(var(--chart-1))"])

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
  emptyText?: string
  showLabel?: boolean
}

function AudiencePicker({ id, label, selectedIds, onChange, emptyText = "Select segment", showLabel = true }: AudiencePickerProps) {
  const names = audiences.filter((audience) => selectedIds.includes(audience.id)).map((audience) => audience.label)
  return (
    <div className="grid min-w-0 gap-1">
      {showLabel ? <span className="text-xs font-medium text-muted-foreground">{label}</span> : null}
      <Popover
        align="start"
        trigger={<span id={id} className="flex min-w-0 w-full items-center justify-between gap-2 text-left"><span className="min-w-0 truncate">{names.length > 0 ? names.join(", ") : emptyText}</span><ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" /></span>}
        triggerButtonProps={{ variant: "outline", "aria-label": label, className: "w-full min-w-0 justify-start" }}
        className="w-80 gap-2"
      >
        <div className="grid gap-2">
          {audiences.map((audience) => {
            const selected = selectedIds.includes(audience.id)
            return <Button key={audience.id} type={selected ? "Secondary" : "Ghost"} aria-pressed={selected} onClick={() => onChange(selected ? selectedIds.filter((selectedId) => selectedId !== audience.id) : [...selectedIds, audience.id])} className="h-auto w-full justify-start whitespace-normal text-left"><span className="grid text-left"><span>{audience.label}</span><span className="text-xs font-normal text-muted-foreground">{audience.description}</span></span></Button>
          })}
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

const compositionColumns: ColumnDef<CompositionDatum>[] = [
  { accessorKey: "label", header: "Category" },
  { accessorKey: "count", header: "HCPs", meta: { align: "right" } },
  { accessorKey: "percentage", header: "% of audience", meta: { align: "right" } },
]

const compositionViews = {
  Specialty: providerComposition,
  Subspecialty: [
    { label: "Interventional", value: 29, count: 206, percentage: "29.0%", fill: "hsl(var(--chart-1))" },
    { label: "Electrophysiology", value: 22, count: 156, percentage: "22.0%", fill: "hsl(var(--chart-2))" },
    { label: "Heart failure", value: 18, count: 128, percentage: "18.0%", fill: "hsl(var(--chart-3))" },
    { label: "General cardiology", value: 17, count: 121, percentage: "17.0%", fill: "hsl(var(--chart-4))" },
    { label: "Other", value: 14, count: 99, percentage: "14.0%", fill: "hsl(var(--chart-5))" },
  ],
  Profession: [
    { label: "Physician", value: 76, count: 540, percentage: "76.1%", fill: "hsl(var(--chart-1))" },
    { label: "Nurse practitioner", value: 12, count: 85, percentage: "12.0%", fill: "hsl(var(--chart-2))" },
    { label: "Physician assistant", value: 8, count: 57, percentage: "8.0%", fill: "hsl(var(--chart-3))" },
    { label: "Other", value: 4, count: 28, percentage: "3.9%", fill: "hsl(var(--chart-4))" },
  ],
} as const satisfies Record<string, readonly CompositionDatum[]>

type CompositionView = keyof typeof compositionViews

function ProviderCompositionCard() {
  const [dimension, setDimension] = React.useState<CompositionView>("Specialty")
  const [detailView, setDetailView] = React.useState<"chart" | "table">("chart")
  const data = compositionViews[dimension]
  const total = data.reduce((sum, item) => sum + item.count, 0)

  return (
    <Card className="gap-0 p-0">
      <header className="flex items-start gap-3 px-5 pt-5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-chart-1/15 text-chart-1"><PieChartIcon aria-hidden="true" className="size-4" /></div>
        <div className="min-w-0 flex-1"><h3 className="truncate text-sm font-semibold leading-5 text-foreground">Provider composition</h3><p className="truncate text-xs leading-[18px] text-muted-foreground">Distribution of validated HCPs</p></div>
        <div className="shrink-0 text-right"><div className="text-xs text-muted-foreground">Total HCPs</div><div className="text-2xl font-semibold leading-7 tabular-nums tracking-tight text-foreground">{total}</div></div>
      </header>
      <CardBody className="grid gap-3 px-5 pb-5 pt-3">
        <div className="flex min-h-5 flex-wrap items-center justify-end gap-2"><div className="flex rounded-[var(--radius-lg)] bg-muted p-1" role="group" aria-label="Provider composition dimension">{(Object.keys(compositionViews) as CompositionView[]).map((view) => <Button key={view} size="Extra Small" type={dimension === view ? "Outline" : "Ghost"} aria-pressed={dimension === view} onClick={() => setDimension(view)}>{view}</Button>)}</div></div>
        {detailView === "chart" ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <ChartContainer config={{ value: { label: dimension, color: "hsl(var(--chart-1))" } }} className="h-56 w-full" aria-label={`${dimension} distribution`}>
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="label" innerRadius="58%" outerRadius="86%" stroke="hsl(var(--card))">
                  <Label position="center" content={({ viewBox }) => {
                    if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox)) return null
                    return <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle"><tspan className="fill-foreground text-2xl font-semibold">{total}</tspan><tspan x={viewBox.cx} dy="1.5em" className="fill-muted-foreground text-xs">HCPs</tspan></text>
                  }} />
                </Pie>
              </PieChart>
            </ChartContainer>
            <div className="grid content-center gap-2">{data.map((item, index) => <div key={item.label} className="flex items-center justify-between gap-2 text-sm"><span className="flex items-center gap-2 text-muted-foreground"><span className={`size-2 rounded-[var(--radius-full)] ${chartFillClasses[index % chartFillClasses.length] ?? chartFillClasses[0]}`} />{item.label}</span><span className="flex gap-2 font-medium text-foreground"><span>{item.count}</span><span className="text-muted-foreground">{item.value}%</span></span></div>)}</div>
          </div>
        ) : <Table data={[...data]} columns={compositionColumns} getRowId={(item) => item.label} selectable={false} showPagination={false} showColumnMenu={false} aria-label={`${dimension} composition table`} />}
        <p className="text-xs text-muted-foreground">Percentages are based on {total.toLocaleString()} HCPs in the selected audience.</p>
        <div className="flex justify-center gap-1"><Button size="Icon Extra Small" type={detailView === "chart" ? "Default" : "Ghost"} aria-label="Show composition chart" aria-pressed={detailView === "chart"} onClick={() => setDetailView("chart")} /><Button size="Icon Extra Small" type={detailView === "table" ? "Default" : "Ghost"} aria-label="Show composition table" aria-pressed={detailView === "table"} onClick={() => setDetailView("table")} /></div>
      </CardBody>
      <footer className="flex items-start gap-2 border-t border-border bg-muted/40 px-5 py-3 text-xs leading-[18px] text-muted-foreground"><LucideSparklesFigma aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" /><p className="min-w-0 flex-1"><strong className="font-semibold text-foreground">{data[0]?.label}</strong> represents the largest share of this audience.</p></footer>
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

function StateMapCard() {
  const topStates = ["IL", "TX", "NY"] as const
  return (
    <Card>
      <CardHeader title="Geographic footprint" description="HCP concentration by state" />
      <CardBody className="grid gap-3 px-4 pb-4">
        <svg viewBox="0 0 470 210" role="img" aria-label="United States state concentration map" className="h-auto w-full">
          <title>State-level HCP concentration map</title>
          {stateTiles.map(([state, column, row]) => {
            const count = stateCounts[state] ?? 0
            return <g key={state}><title>{`${state}: ${count.toLocaleString()} HCPs`}</title><rect x={column * 31} y={row * 31} width="27" height="27" rx="4" fill={stateColor(count)} stroke="hsl(var(--card))" strokeWidth="1" /><text x={column * 31 + 13.5} y={row * 31 + 17} textAnchor="middle" className="fill-background text-[8px] font-medium">{state}</text></g>
          })}
        </svg>
        <div className="flex items-center justify-between text-xs text-muted-foreground"><span>Fewer HCPs</span><div className="flex gap-1" aria-hidden="true"><span className="size-3 rounded-[var(--radius-sm)] bg-muted" /><span className="size-3 rounded-[var(--radius-sm)] bg-chart-5" /><span className="size-3 rounded-[var(--radius-sm)] bg-chart-2" /><span className="size-3 rounded-[var(--radius-sm)] bg-chart-1" /></div><span>More HCPs</span></div>
        <p className="text-xs text-muted-foreground">{topStates.map((state) => `${state} ${stateCounts[state]?.toLocaleString() ?? 0}`).join(" · ")}</p>
      </CardBody>
    </Card>
  )
}

function ProfileInsights({ hcpCount }: { hcpCount: number }) {
  return (
    <div className="grid gap-4">
      <div><h2 className="text-lg font-semibold text-foreground">Audience at a glance</h2><p className="text-sm text-muted-foreground">A view of specialty, location, and practice across the selected audience.</p></div>
      <div className="grid gap-4 xl:grid-cols-3">
        <ProviderCompositionCard />
        <StateMapCard />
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
  const [selectedIds, setSelectedIds] = React.useState<AudienceId[]>([])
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
      <main className="flex min-h-full w-full flex-1 flex-col">
        <section className="flex min-h-0 flex-1 items-center justify-center" aria-labelledby="audience-selection-heading">
          <Empty className="max-w-md flex-none border-0 bg-transparent p-0">
            <EmptyHeader className="w-full max-w-xl">
              <EmptyMedia variant="default" aria-hidden="true"><UsersRound className="size-5" /></EmptyMedia>
              <EmptyTitle id="audience-selection-heading">No audience selected</EmptyTitle>
              <EmptyDescription>Select an audience to see its HCP profile</EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="max-w-md items-stretch text-left">
              <AudiencePicker id="segment-selection-start" label="Segment selection" selectedIds={selectedIds} onChange={setSelectedIds} emptyText="Select an audience" showLabel={false} />
            </EmptyContent>
          </Empty>
        </section>
        <p className="p-4 text-xs text-muted-foreground">Prototype only · All figures are synthetic and do not represent actual HCPs or live Zeta data.</p>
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
        className="w-full pt-4 [&_[data-slot=action-bar-main]]:hidden [&>[data-slot=separator]]:hidden"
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
