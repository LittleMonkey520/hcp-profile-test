"use client"

import * as React from "react"
import { BadgePlus, BookOpen, Ellipsis, HeartHandshake, Landmark, ListFilter, MapPin, MapPinned, PieChart as PieChartIcon, Plus, Search, ShoppingBag, TrendingUp, Tv, UsersRound, X, type LucideIcon } from "lucide-react"
import { BarChart, ChartCard, GeoMap, LineChart, PieChart, RankedBars, SegmentedBar, Stat } from "@olympus/charts"
import { OlympusPackageBoundary } from "@/../vendor/olympus/adapters/b467a4e7688da47efdd8e2fd9bfdb81e3a7070172a72bbf46acb290f786c0793/boundary"
import { LucideSparklesFigma } from "@/components/zeta/assets/lucide-sparkles-figma"
import { ActionBar } from "@/components/zeta/buttons/action-bar"
import { Button } from "@/components/zeta/buttons/button"
import { Card, CardBody, CardHeader } from "@/components/zeta/cards/card"
import { Avatar } from "@/components/zeta/avatars/avatar"
import { Badge } from "@/components/zeta/content/badge"
import { Checkbox } from "@/components/zeta/forms/checkbox"
import { Input } from "@/components/zeta/forms/input"
import { Toggle } from "@/components/zeta/forms/toggle"
import { Popover } from "@/components/zeta/menus/popover"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/shadcn/button-group"
import { NativeSelect, NativeSelectOption } from "@/components/shadcn/native-select"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/shadcn/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@olympus/ui/shadcn/tabs"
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
type PresentationMode = "tabs" | "all-data"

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
}

interface CompositionDatum extends DistributionDatum {
  count: number
  percentage: string
}

interface HcpProfile {
  id: string
  name: string
  specialty: string
  location: string
  audienceIds: readonly AudienceId[]
}

interface PackageChartBoundaryProps {
  children: React.ReactNode
  className?: string
}

function PackageChartBoundary({ children, className }: PackageChartBoundaryProps) {
  return <OlympusPackageBoundary brand="zeta" theme="light" className={["block w-full", className].filter(Boolean).join(" ")}>{children}</OlympusPackageBoundary>
}

const audiences: readonly Audience[] = [
  { id: "cardiology-list", label: "Cardiology Priority HCPs", description: "Client list · Deciles available", hcpCount: 24680, specialties: 8, subSpecialties: 15 },
  { id: "oncology-list", label: "Oncology Treatment Initiators", description: "Client list · Deciles available", hcpCount: 21420, specialties: 9, subSpecialties: 16 },
  { id: "endocrinology-list", label: "Zeta Endocrinology Specialists", description: "Zeta NPI audience", hcpCount: 18260, specialties: 7, subSpecialties: 12 },
  { id: "neurology-list", label: "Zeta Neurology Specialists", description: "Zeta NPI audience", hcpCount: 16740, specialties: 7, subSpecialties: 13 },
]

const hcpProfiles: readonly HcpProfile[] = [
  { id: "1999900016", name: "Dr. Maya Chen", specialty: "Endocrinology", location: "Chicago, IL", audienceIds: ["cardiology-list", "endocrinology-list"] },
  { id: "DEMO-0002", name: "Avery Adams", specialty: "Family medicine", location: "New York, NY", audienceIds: ["cardiology-list"] },
  { id: "DEMO-0003", name: "Jordan Adams", specialty: "Cardiology", location: "Houston, TX", audienceIds: ["cardiology-list"] },
  { id: "DEMO-0004", name: "Taylor Adams", specialty: "Family medicine", location: "Miami, FL", audienceIds: ["cardiology-list"] },
  { id: "DEMO-0005", name: "Morgan Adams", specialty: "Cardiology", location: "Chicago, IL", audienceIds: ["cardiology-list"] },
  { id: "DEMO-0006", name: "Dr. Priya Shah", specialty: "Medical oncology", location: "Boston, MA", audienceIds: ["oncology-list"] },
  { id: "DEMO-0007", name: "Noah Williams", specialty: "Hematology", location: "Seattle, WA", audienceIds: ["oncology-list"] },
  { id: "DEMO-0008", name: "Sofia Martinez", specialty: "Diabetes", location: "Phoenix, AZ", audienceIds: ["endocrinology-list"] },
  { id: "DEMO-0009", name: "Ethan Brooks", specialty: "Endocrinology", location: "Denver, CO", audienceIds: ["endocrinology-list"] },
  { id: "DEMO-0010", name: "Dr. Nina Patel", specialty: "Neurology", location: "San Francisco, CA", audienceIds: ["neurology-list"] },
  { id: "DEMO-0011", name: "Liam Foster", specialty: "Movement disorders", location: "Philadelphia, PA", audienceIds: ["neurology-list"] },
]

const tabs = [
  { id: "profile", label: "Audience at a glance" },
  { id: "marketing", label: "Prescribing behavior & trends" },
  { id: "content", label: "Media opportunities" },
  { id: "location", label: "Blue Jean Moments" },
] as const

const decileOptions = [
  { value: "all", label: "All Deciles" },
  { value: "top", label: "Top decile" },
  { value: "second", label: "Second decile" },
  { value: "third", label: "Third decile" },
] as const

const dateOptions = [
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "last-7-days", label: "Last 7 days" },
  { value: "last-30-days", label: "Last 30 days" },
] as const

const dateFieldOptions = [
  { value: "created", label: "Date created" },
  { value: "modified", label: "Date modified" },
  { value: "launched", label: "Date launched" },
] as const

type DateField = (typeof dateFieldOptions)[number]["value"]

interface DateFilterValue {
  range: string
  fields: readonly DateField[]
}

const defaultDateFilter: DateFilterValue = { range: "today", fields: [] }

const providerComposition = [
  { label: "Cardiology", value: 35, count: 250, percentage: "35.2%" },
  { label: "Internal medicine", value: 20, count: 142, percentage: "20.0%" },
  { label: "Family medicine", value: 15, count: 108, percentage: "15.2%" },
  { label: "Neurology", value: 11, count: 75, percentage: "10.6%" },
  { label: "Endocrinology", value: 10, count: 68, percentage: "9.6%" },
  { label: "Remaining categories", value: 9, count: 67, percentage: "9.4%" },
] as const satisfies readonly CompositionDatum[]

const payerMix = [
  { label: "Meridian Health", value: 45 },
  { label: "Harbor Health", value: 30 },
  { label: "Summit Health", value: 15 },
  { label: "Other / unknown", value: 10 },
] as const

const blueJeanChannels = [
  { name: "Display", value: 568 },
  { name: "OLV", value: 492 },
  { name: "CTV", value: 436 },
  { name: "Linear", value: 381 },
  { name: "Email", value: 318 },
  { name: "Social", value: 264 },
] as const

const blueJeanIndex = [
  { name: "Display", value: 126 },
  { name: "OLV", value: 118 },
  { name: "CTV", value: 114 },
  { name: "Linear", value: 109 },
  { name: "Email", value: 105 },
  { name: "Social", value: 102 },
] as const

const magazineTransactions = [
  { name: "Traveler Magazine", value: 1207 },
  { name: "The New York Times", value: 4274 },
  { name: "Hudson News", value: 3311 },
  { name: "Gannett Publishing", value: 1927 },
] as const

const linearTvPrograms = [
  { name: "College Football", value: 2211 },
  { name: "MLB Baseball", value: 1861 },
  { name: "NFL Football", value: 1424 },
  { name: "Paid Programming", value: 1319 },
  { name: "U.S. Open Tennis", value: 1163 },
  { name: "Lanterns", value: 1123 },
  { name: "Shelter", value: 1005 },
  { name: "SportsCenter", value: 921 },
] as const

const locationVisits = [
  { name: "7 Eleven", value: 1919 },
  { name: "Starbucks", value: 1682 },
] as const

const trendData = [
  { week: "W1", competitive: 66, newToBrand: 31 }, { week: "W2", competitive: 53, newToBrand: 35 },
  { week: "W3", competitive: 58, newToBrand: 42 }, { week: "W4", competitive: 55, newToBrand: 47 },
  { week: "W5", competitive: 72, newToBrand: 39 }, { week: "W6", competitive: 81, newToBrand: 45 },
  { week: "W7", competitive: 77, newToBrand: 41 }, { week: "W8", competitive: 83, newToBrand: 32 },
  { week: "W9", competitive: 61, newToBrand: 38 }, { week: "W10", competitive: 57, newToBrand: 42 },
  { week: "W11", competitive: 63, newToBrand: 36 }, { week: "W12", competitive: 78, newToBrand: 31 },
] as const

const stateCounts: Readonly<Record<string, number>> = {
  AL: 1890, AK: 230, AR: 1210, AZ: 3580, CA: 5960, CO: 2140, CT: 1440, DE: 480, FL: 4250, GA: 3120, HI: 610, IA: 990, ID: 670, IL: 4820, IN: 2530, KS: 940, KY: 1430, LA: 1560, MA: 2760, MD: 2290, ME: 530, MI: 3380, MN: 2180, MO: 2100, MS: 920, MT: 390, NC: 3490, ND: 330, NE: 680, NH: 620, NJ: 3360, NM: 720, NV: 1090, NY: 5380, OH: 4120, OK: 1260, OR: 1550, PA: 3960, RI: 430, SC: 1890, SD: 350, TN: 2650, TX: 5240, UT: 1050, VA: 2900, VT: 290, WA: 2670, WI: 2260, WV: 540, WY: 210,
}

const cityCounts = [
  { name: "Los Angeles, CA", value: 1230 },
  { name: "New York, NY", value: 1120 },
  { name: "Houston, TX", value: 980 },
  { name: "Chicago, IL", value: 860 },
  { name: "Phoenix, AZ", value: 720 },
]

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
  return labels.map((label, index) => ({ label, value: Math.round(population * ((weights[index] ?? 1) / total)) }))
}

interface AudiencePickerProps {
  id: string
  label: string
  selectedIds: readonly AudienceId[]
  onChange: (ids: AudienceId[]) => void
  emptyText?: string
  showLabel?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

function AudiencePicker({ id, label, selectedIds, onChange, emptyText = "Select segment", showLabel = true, open, onOpenChange }: AudiencePickerProps) {
  return (
    <div className="grid min-w-0 gap-1">
      {showLabel ? <span className="text-xs font-medium text-muted-foreground">{label}</span> : null}
      <Select value={selectedIds[0]} onValueChange={(value) => onChange([value as AudienceId])} open={open} onOpenChange={onOpenChange}>
        <SelectTrigger id={id} aria-label={label} className="w-full"><SelectValue placeholder={emptyText} /></SelectTrigger>
        <SelectContent position="popper"><SelectGroup>{audiences.map((audience) => <SelectItem key={audience.id} value={audience.id}>{audience.label}</SelectItem>)}</SelectGroup></SelectContent>
      </Select>
    </div>
  )
}

interface DecileFilterProps {
  value: string
  onChange: (value: string) => void
}

function DecileFilter({ value, onChange }: DecileFilterProps) {
  const [open, setOpen] = React.useState(false)
  const selectedOption = decileOptions.find((option) => option.value === value) ?? decileOptions[0]

  return (
    <Popover open={open} onOpenChange={setOpen} align="start" triggerButtonProps={{ variant: "secondary", size: "xs", className: "h-6 gap-1.5 rounded-[var(--radius-md)] px-2 text-xs leading-3 font-normal shadow-xs" }} trigger={<Button type="Secondary" size="Extra Small" aria-label="Filter by decile" className="h-6 gap-1.5 rounded-[var(--radius-md)] px-2 text-xs leading-3 font-normal shadow-xs">{selectedOption.label}</Button>}>
      <div className="grid w-full gap-3">
        <div className="grid gap-1"><p className="text-sm font-semibold text-foreground">Decile selection</p><p className="text-xs text-muted-foreground">Narrow the eligible client list by decile.</p></div>
        <div className="grid gap-1" role="group" aria-label="Decile filters">
          {decileOptions.map((option) => <Button key={option.value} type={value === option.value ? "Secondary" : "Ghost"} size="Small" className="w-full justify-start" onClick={() => { onChange(option.value); setOpen(false) }}>{option.label}</Button>)}
        </div>
      </div>
    </Popover>
  )
}

interface DateFilterProps {
  value: DateFilterValue
  onChange: (value: DateFilterValue) => void
}

function DateFilter({ value, onChange }: DateFilterProps) {
  const [open, setOpen] = React.useState(false)
  const selectedOption = dateOptions.find((option) => option.value === value.range) ?? dateOptions[0]

  return (
    <Popover open={open} onOpenChange={setOpen} align="start" triggerButtonProps={{ variant: "secondary", size: "xs", className: "h-6 gap-1.5 rounded-[var(--radius-md)] px-2 text-xs leading-3 font-normal shadow-xs" }} trigger={<Button type="Secondary" size="Extra Small" aria-label="Filter by date" className="h-6 gap-1.5 rounded-[var(--radius-md)] px-2 text-xs leading-3 font-normal shadow-xs">{selectedOption.label}</Button>}>
      <div className="grid w-full gap-3">
        <div className="grid gap-1"><p className="text-sm font-semibold text-foreground">Date</p><p className="text-xs text-muted-foreground">Limit the reporting period for this audience.</p></div>
        <div className="grid gap-1" role="group" aria-label="Date filters">
          {dateOptions.map((option) => <Button key={option.value} type={value.range === option.value ? "Secondary" : "Ghost"} size="Small" className="w-full justify-start" onClick={() => { onChange({ ...value, range: option.value }); setOpen(false) }}>{option.label}</Button>)}
        </div>
      </div>
    </Popover>
  )
}

interface IndividualHcpFilterProps {
  selectedAudienceIds: readonly AudienceId[]
  selectedHcpId: string | null
  onSelectHcp: (id: string | null) => void
}

function IndividualHcpFilter({ selectedAudienceIds, selectedHcpId, onSelectHcp }: IndividualHcpFilterProps) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const availableProfiles = hcpProfiles.filter((profile) => profile.audienceIds.some((audienceId) => selectedAudienceIds.includes(audienceId)))
  const selectedProfile = availableProfiles.find((profile) => profile.id === selectedHcpId)
  const normalizedQuery = query.trim().toLowerCase()
  const filteredProfiles = availableProfiles.filter((profile) => [profile.name, profile.id, profile.specialty, profile.location].some((item) => item.toLowerCase().includes(normalizedQuery)))

  const selectProfile = (id: string | null) => {
    onSelectHcp(id)
    setOpen(false)
    setQuery("")
  }

  return (
    <Popover open={open} onOpenChange={setOpen} align="start" triggerButtonProps={{ variant: "secondary", size: "xs", className: "h-6 gap-1.5 rounded-[var(--radius-md)] px-2 text-xs leading-3 font-normal shadow-xs" }} trigger={<Button type="Secondary" size="Extra Small" aria-label="Filter by individual HCP" className="h-6 gap-1.5 rounded-[var(--radius-md)] px-2 text-xs leading-3 font-normal shadow-xs">{selectedProfile?.name ?? "All HCPs"}</Button>}>
      <div className="grid w-full gap-3">
        <div className="grid gap-1"><p className="text-sm font-semibold text-foreground">Individual HCP</p><p className="text-xs text-muted-foreground">Fictional profiles in the selected audience and deciles.</p></div>
        <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name or example ID" aria-label="Search HCPs" autoFocus />
        <div className="grid max-h-80 gap-1 overflow-y-auto" role="group" aria-label="Individual HCP filters">
          <Button type={selectedHcpId === null ? "Secondary" : "Ghost"} size="Small" className="w-full justify-start" onClick={() => selectProfile(null)}>All HCPs · Audience summary</Button>
          {filteredProfiles.map((profile) => <Button key={profile.id} type={selectedHcpId === profile.id ? "Secondary" : "Ghost"} size="Small" className="h-auto w-full justify-start text-left" onClick={() => selectProfile(profile.id)}><span className="grid min-w-0 gap-0.5"><span className="font-medium text-foreground">{profile.name}</span><span className="text-xs font-normal text-muted-foreground">{profile.specialty} · {profile.location} · {profile.id}</span></span></Button>)}
          {filteredProfiles.length === 0 ? <p className="px-2 py-1 text-xs text-muted-foreground">No HCPs match this search.</p> : null}
        </div>
      </div>
    </Popover>
  )
}

type AudienceFilterId = "date" | "decile" | "hcp"

interface AddAudienceFilterProps {
  activeFilters: readonly AudienceFilterId[]
  onAdd: (filter: AudienceFilterId) => void
  onApplyDate: (value: DateFilterValue) => void
}

function AddAudienceFilter({ activeFilters, onAdd, onApplyDate }: AddAudienceFilterProps) {
  const [open, setOpen] = React.useState(false)
  const [view, setView] = React.useState<"menu" | "date">("menu")
  const [dateFields, setDateFields] = React.useState<DateField[]>([])
  const [dateRange, setDateRange] = React.useState(defaultDateFilter.range)
  const options: readonly { id: AudienceFilterId; label: string }[] = [
    { id: "date", label: "Date" },
    { id: "decile", label: "Deciles" },
    { id: "hcp", label: "Individual HCP" },
  ]
  const allDateFieldsSelected = dateFields.length === dateFieldOptions.length
  const resetDateView = () => {
    setView("menu")
    setDateFields([])
    setDateRange(defaultDateFilter.range)
  }
  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (!nextOpen) resetDateView()
  }
  const toggleDateField = (field: DateField, checked: boolean) => {
    setDateFields((current) => checked ? [...new Set([...current, field])] : current.filter((item) => item !== field))
  }
  const applyDateFilter = () => {
    onApplyDate({ range: dateRange, fields: dateFields })
    onAdd("date")
    setOpen(false)
  }

  return (
    <Popover
      open={open}
      onOpenChange={handleOpenChange}
      align="start"
      triggerButtonProps={{ variant: "outline", size: "xs" }}
      trigger={<Button type="Outline" size="Extra Small" aria-label="Add filter"><Plus aria-hidden="true" />Filter</Button>}
    >
      {view === "menu" ? <div className="grid w-full gap-1" role="menu" aria-label="Add audience filter">
        {options.map((option) => <Button key={option.id} type="Ghost" size="Small" disabled={activeFilters.includes(option.id)} className="w-full justify-start" onClick={() => { if (option.id === "date") { setView("date"); return }; onAdd(option.id); setOpen(false) }}>{option.label}</Button>)}
      </div> : <div className="grid w-full gap-4" role="group" aria-label="Date filter configuration">
        <Checkbox label="All" checked={allDateFieldsSelected} onCheckedChange={(checked) => setDateFields(checked === true ? dateFieldOptions.map((option) => option.value) : [])} />
        <div className="grid gap-3 sm:grid-cols-2">
          {dateFieldOptions.map((option) => <Checkbox key={option.value} label={option.label} checked={dateFields.includes(option.value)} onCheckedChange={(checked) => toggleDateField(option.value, checked === true)} />)}
        </div>
        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger aria-label="Date range" className="w-full"><SelectValue /></SelectTrigger>
          <SelectContent position="popper"><SelectGroup>{dateOptions.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectGroup></SelectContent>
        </Select>
        <div className="flex justify-end"><Button type="Default" size="Small" onClick={applyDateFilter}>Apply</Button></div>
      </div>}
    </Popover>
  )
}

interface AppliedAudienceFilterProps {
  label: string
  onRemove: () => void
  children: React.ReactNode
}

function AppliedAudienceFilter({ label, onRemove, children }: AppliedAudienceFilterProps) {
  return <div className="flex items-center gap-1"><div>{children}</div><Button type="Secondary" size="Icon Extra Small" aria-label={`Remove ${label} filter`} onClick={onRemove}><X aria-hidden="true" /></Button></div>
}

interface ReportCardProps {
  title: string
  description: string
  data: readonly DistributionDatum[]
}

const reportCardTreatments: Record<string, { icon: LucideIcon; insight: string }> = {
  "Reading interests": { icon: BookOpen, insight: "Clinical news and cardiovascular topics lead content engagement." },
  "TV interests": { icon: Tv, insight: "News and sports lead the audience's TV engagement signals." },
  "Location categories": { icon: MapPin, insight: "Grocery and pharmacy are the largest observed visitation categories." },
  "Commerce signals": { icon: ShoppingBag, insight: "Health and grocery lead the audience's purchase-propensity signals." },
  "Audience comparison": { icon: UsersRound, insight: "Audience scale carries half of the comparison weighting, ahead of specialties." },
}

function ReportCard({ title, description, data }: ReportCardProps) {
  const treatment = reportCardTreatments[title]
  const chart = <BarChart
    categories={data.map((item) => item.label)}
    series={[{ key: "hcps", label: "HCPs", values: data.map((item) => item.value) }]}
    axis={Boolean(treatment)}
    legend={false}
    height={192}
    label={`${title} distribution`}
  />

  if (treatment) {
    const Icon = treatment.icon
    return (
      <PackageChartBoundary><ChartCard title={title} subtitle={description} icon={<Icon aria-hidden="true" />} insight={treatment.insight}>
        {chart}
      </ChartCard></PackageChartBoundary>
    )
  }

  return (
    <Card>
      <CardHeader title={title} description={description} />
      <CardBody className="px-4 pb-4">
        <PackageChartBoundary>{chart}</PackageChartBoundary>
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
    <PackageChartBoundary className="h-full"><ChartCard
      className="h-full"
      title={title}
      subtitle={description}
      icon={<Landmark aria-hidden="true" />}
      insight="Meridian Health represents 45% of the illustrative claim mix, 15 points above Harbor Health."
    >
        <PieChart
          data={data.map((item) => ({ name: item.label, value: item.value }))}
          type="donut"
          centerValue={centerValue}
          centerLabel={centerLabel}
          legend="breakdown"
          height={224}
          label={title}
        />
    </ChartCard></PackageChartBoundary>
  )
}

const compositionViews = {
  Specialty: providerComposition,
  Subspecialty: [
    { label: "Interventional", value: 29, count: 206, percentage: "29.0%" },
    { label: "Electrophysiology", value: 22, count: 156, percentage: "22.0%" },
    { label: "Heart failure", value: 18, count: 128, percentage: "18.0%" },
    { label: "General cardiology", value: 17, count: 121, percentage: "17.0%" },
    { label: "Other", value: 14, count: 99, percentage: "14.0%" },
  ],
  Profession: [
    { label: "Physician", value: 76, count: 540, percentage: "76.1%" },
    { label: "Nurse practitioner", value: 12, count: 85, percentage: "12.0%" },
    { label: "Physician assistant", value: 8, count: 57, percentage: "8.0%" },
    { label: "Other", value: 4, count: 28, percentage: "3.9%" },
  ],
} as const satisfies Record<string, readonly CompositionDatum[]>

type CompositionView = keyof typeof compositionViews

function ProviderCompositionCard() {
  const [dimension, setDimension] = React.useState<CompositionView>("Specialty")
  const data = compositionViews[dimension]
  const total = data.reduce((sum, item) => sum + item.count, 0)

  return (
    <Card className="gap-0 p-0">
      <header className="flex items-start gap-3 px-5 pt-5">
        <div className="flex size-10 shrink-0 items-center justify-center text-chart-2"><PieChartIcon aria-hidden="true" className="size-4" /></div>
        <div className="min-w-0 flex-1"><h3 className="truncate text-sm font-semibold leading-5 text-foreground">Provider composition</h3><p className="truncate text-xs leading-[18px] text-muted-foreground">Distribution of validated HCPs</p></div>
        <div className="shrink-0 text-right"><div className="text-xs text-muted-foreground">Total HCPs</div><div className="text-2xl font-semibold leading-7 tabular-nums tracking-tight text-foreground">{total}</div></div>
      </header>
      <CardBody className="grid gap-3 px-5 pb-5 pt-3">
        <div className="flex min-h-5 flex-wrap items-center justify-end gap-2"><Tabs value={dimension} onValueChange={(value) => setDimension(value as CompositionView)} className="w-fit"><TabsList aria-label="Provider composition dimension">{(Object.keys(compositionViews) as CompositionView[]).map((view) => <TabsTrigger key={view} value={view} className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">{view}</TabsTrigger>)}</TabsList></Tabs></div>
        <PackageChartBoundary><PieChart
          data={data.map((item) => ({ name: item.label, value: item.count }))}
          type="donut"
          centerValue={total.toLocaleString()}
          centerLabel="HCPs"
          legend="breakdown"
          height={224}
          label={`${dimension} distribution`}
        /></PackageChartBoundary>
        <p className="text-xs text-muted-foreground">Percentages are based on {total.toLocaleString()} HCPs in the selected audience.</p>
      </CardBody>
      <footer className="flex h-11 items-start gap-2 border-t border-border bg-muted/40 px-5 py-3 text-xs leading-[18px] text-muted-foreground"><LucideSparklesFigma aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" /><p className="min-w-0 flex-1 truncate"><strong className="font-semibold text-foreground">{data[0]?.label}</strong> represents the largest share of this audience.</p></footer>
    </Card>
  )
}

interface TrendCardProps {
  title: string
  description: string
  series: "competitive" | "newToBrand"
}

function TrendCard({ title, description, series }: TrendCardProps) {
  const Icon = series === "competitive" ? TrendingUp : BadgePlus
  const insight = series === "competitive"
    ? "Competitive TRx finished at 78, up 18% from 66 at the start of the 12-week period."
    : "New-to-brand Rx finished at 42, up 35% from 31 at the start of the 12-week period."

  return (
    <PackageChartBoundary><ChartCard
      title={title}
      subtitle={description}
      icon={<Icon aria-hidden="true" />}
      insight={insight}
    >
        <LineChart
          categories={trendData.map((item) => item.week)}
          series={[{ key: series, label: title, values: trendData.map((item) => item[series]) }]}
          type="line"
          curve="smooth"
          dots
          axis
          legend={false}
          height={208}
          label={title}
        />
    </ChartCard></PackageChartBoundary>
  )
}

interface MetricCardProps {
  label: string
  value: string
  detail: string
}

interface HcpStatisticCardProps extends MetricCardProps {
  sparkline: readonly number[]
  delta: string
}

function MetricCard({ label, value, detail }: MetricCardProps) {
  return <Card><CardBody className="grid gap-1"><span className="text-sm font-medium text-muted-foreground">{label}</span><span className="text-2xl font-semibold text-foreground">{value}</span><span className="text-xs text-muted-foreground">{detail}</span></CardBody></Card>
}

function HcpStatisticCard({ label, value, detail, sparkline, delta }: HcpStatisticCardProps) {
  return <Card><CardBody className="grid gap-2"><PackageChartBoundary><Stat label={label} value={value} sparkline={[...sparkline]} delta={{ value: delta, direction: "up", tone: "positive", label: detail }} /></PackageChartBoundary></CardBody></Card>
}

function StateMapCard() {
  const [geoView, setGeoView] = React.useState<"state" | "city">("state")
  const states = Object.entries(stateCounts).map(([name, value]) => ({ name, value }))
  const isStateView = geoView === "state"
  const geographicControls = <Tabs value={geoView} onValueChange={(value) => setGeoView(value as "state" | "city")} className="w-fit"><TabsList aria-label="Geographic view"><TabsTrigger value="state" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">State</TabsTrigger><TabsTrigger value="city" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">City</TabsTrigger></TabsList></Tabs>

  return (
    <PackageChartBoundary><ChartCard
        className="[&>footer]:h-11"
        title="Geographic footprint"
        subtitle={isStateView ? "HCP concentration by state" : "HCP concentration by city"}
        icon={<MapPinned aria-hidden="true" />}
        kpi={isStateView ? { label: "Top state", value: "CA 5,960" } : { label: "Top city", value: "Los Angeles, CA 1,230" }}
        insight="Highest-concentration markets lead the selected audience."
      >
        {isStateView ? <GeoMap
          data={states}
          type="us"
          domain={[0, 6000]}
          callouts={3}
          legend={false}
          valueLabel="HCPs"
          formatValue={(value) => value.toLocaleString()}
          controls={geographicControls}
          height={260}
          label="United States state concentration map"
        /> : <RankedBars
          data={cityCounts}
          valueLabel="HCPs"
          labels="beside"
          limit={5}
          formatValue={(value) => value.toLocaleString()}
          controls={geographicControls}
          height={260}
          label="City-level HCP concentration"
        />}
      </ChartCard></PackageChartBoundary>
  )
}

function ProfileInsights({ hcpCount }: { hcpCount: number }) {
  return (
    <section id="audience-at-a-glance" className="grid gap-4" aria-labelledby="audience-at-a-glance-heading">
      <div><h2 id="audience-at-a-glance-heading" className="text-lg font-semibold text-foreground">Audience at a glance</h2><p className="text-sm text-muted-foreground">A view of specialty, location, and practice across the selected audience.</p></div>
      <div className="grid gap-4 lg:grid-cols-2">
        <ProviderCompositionCard />
        <StateMapCard />
      </div>
    </section>
  )
}

function MarketingInsights() {
  return <section id="prescribing-behavior-trends" className="grid gap-4" aria-labelledby="prescribing-behavior-trends-heading"><div><h2 id="prescribing-behavior-trends-heading" className="text-lg font-semibold text-foreground">Prescribing behavior & trends</h2><p className="text-sm text-muted-foreground">Illustrative reference sample · last 12 months</p></div><div className="grid gap-4 lg:grid-cols-4"><MetricCard label="Mounjaro prescriptions" value="149,732" detail="Simulated total TRx · 12 months" /><HcpStatisticCard label="Diabetes category prescriptions" value="345,864" detail="vs. prior 12 months" delta="+7.8%" sparkline={[278120, 284900, 291740, 298300, 304520, 310880, 317640, 322190, 329850, 334120, 340670, 345864]} /><HcpStatisticCard label="Competitive therapy patients" value="68,590" detail="vs. prior 12 months" delta="+4.2%" sparkline={[59240, 60180, 60890, 61460, 62520, 63140, 63980, 64570, 65190, 66110, 67430, 68590]} /><HcpStatisticCard label="NRx : TRx ratio" value="16%" detail="vs. prior 12 months" delta="+1.3 pts" sparkline={[12.4, 12.9, 13.1, 13.6, 13.8, 14.2, 14.1, 14.7, 14.9, 15.2, 15.6, 16]} /></div><div className="grid gap-4 lg:grid-cols-2"><TrendCard title="Competitive TRx" description="Example weekly trend · 12 months" series="competitive" /><TrendCard title="NRx · New to brand" description="Example weekly trend · 12 months" series="newToBrand" /></div><div className="grid items-stretch gap-4 lg:grid-cols-2"><DonutCard title="Payer mix" description="Illustrative claim share by insurance company" data={payerMix} centerValue="100" centerLabel="percent" /><PackageChartBoundary className="h-full"><ChartCard className="h-full [&>footer]:mt-auto" title="Brand loyalty" subtitle="Illustrative, mutually exclusive sample classifications" icon={<HeartHandshake aria-hidden="true" />} insight="885 HCPs prescribe Mounjaro more than other diabetes brands, while 58 switched after another therapy."><SegmentedBar className="[&_ul]:grid-cols-1" data={[{ name: "Prescribe more", value: 885 }, { name: "Switched", value: 58 }, { name: "Stopped", value: 57 }]} legend="breakdown" ranked height={16} label="Brand loyalty classifications" /></ChartCard></PackageChartBoundary></div></section>
}

interface BlueJeanFilterProps {
  label: string
  value: string
  onChange: (value: string) => void
  options: readonly { value: string; label: string }[]
}

function BlueJeanFilter({ label, value, onChange, options }: BlueJeanFilterProps) {
  return <label className="grid min-w-0 gap-1 text-xs font-medium text-muted-foreground"><span>{label}</span><NativeSelect value={value} onChange={(event) => onChange(event.target.value)} className="w-full">{options.map((option) => <NativeSelectOption key={option.value} value={option.value}>{option.label}</NativeSelectOption>)}</NativeSelect></label>
}

function BlueJeanMoments() {
  const [measure, setMeasure] = React.useState<"volume" | "index">("volume")
  const [specialty, setSpecialty] = React.useState("all")
  const [rxWriting, setRxWriting] = React.useState("all")
  const [dxActivity, setDxActivity] = React.useState("all")
  const [pxActivity, setPxActivity] = React.useState("all")
  const activeFilters = [specialty, rxWriting, dxActivity, pxActivity].filter((value) => value !== "all").length
  const channels = (measure === "volume" ? blueJeanChannels : blueJeanIndex).map((channel, index) => ({ ...channel, value: Math.round(channel.value * (1 - activeFilters * 0.04 - index * activeFilters * 0.005)) }))
  const specialtyOptions = [{ value: "all", label: "All specialties" }, { value: "cardiology", label: "Cardiology" }, { value: "oncology", label: "Oncology" }] as const
  const activityOptions = [{ value: "all", label: "All activity" }, { value: "high", label: "High activity" }, { value: "emerging", label: "Emerging activity" }] as const
  const filterControls = <div className="grid w-full gap-3 md:grid-cols-2 xl:grid-cols-4"><BlueJeanFilter label="HCP specialty" value={specialty} onChange={setSpecialty} options={specialtyOptions} /><BlueJeanFilter label="Rx writing volume" value={rxWriting} onChange={setRxWriting} options={activityOptions} /><BlueJeanFilter label="Dx activity" value={dxActivity} onChange={setDxActivity} options={activityOptions} /><BlueJeanFilter label="Px activity" value={pxActivity} onChange={setPxActivity} options={activityOptions} /></div>
  const measureControls = <div className="flex rounded-[var(--radius-lg)] bg-muted p-1" role="group" aria-label="Channel measure"><Button size="Extra Small" type={measure === "volume" ? "Outline" : "Ghost"} aria-pressed={measure === "volume"} onClick={() => setMeasure("volume")}>Volume</Button><Button size="Extra Small" type={measure === "index" ? "Outline" : "Ghost"} aria-pressed={measure === "index"} onClick={() => setMeasure("index")}>Index</Button></div>

  return <section id="blue-jean-moments" className="grid gap-4" aria-labelledby="blue-jean-moments-heading">
    <div><h2 id="blue-jean-moments-heading" className="text-lg font-semibold text-foreground">Blue Jean Moments</h2><p className="text-sm text-muted-foreground">Explore simulated channels and illustrative reference signals.</p></div>
    <PackageChartBoundary><ChartCard title="Channel breakouts" subtitle="710 fictional HCPs match filters · simulated active channels · last 30 days" insight="Simulated channel activity; volume counts HCPs active in each channel, while index uses 100 as the example baseline."><div className="grid gap-4">{filterControls}<RankedBars data={[...channels]} valueLabel={measure === "volume" ? "HCPs" : "Index"} labels="inside" share={false} controls={measureControls} height={248} label="Channel breakout activity" /></div></ChartCard></PackageChartBoundary>
    <div className="grid items-stretch gap-4 lg:grid-cols-2">
      <PackageChartBoundary className="h-full"><ChartCard className="h-full [&>footer]:mt-auto" title="News & magazine transactions" subtitle="Sample customer counts and index · transactions are not measures of reading" insight="The New York Times leads the sample transaction set at 4,274 customers."><RankedBars data={[...magazineTransactions]} valueLabel="Customers" labels="beside" sort="none" share={false} axis={false} height={184} label="News and magazine transactions" /></ChartCard></PackageChartBoundary>
      <PackageChartBoundary className="h-full"><ChartCard className="h-full" title="Linear TV programs" subtitle="Sample top programs by customer count and index" insight="College Football has the highest sample audience at 2,211 customers."><RankedBars data={[...linearTvPrograms]} valueLabel="Customers" labels="beside" sort="none" share={false} axis={false} height={296} label="Linear TV programs" /></ChartCard></PackageChartBoundary>
    </div>
    <PackageChartBoundary><ChartCard title="Location visits" subtitle="Sample customer counts and index · people may appear in multiple locations" insight="7 Eleven and Starbucks lead the sample location visitation signals."><div className="grid gap-4"><label className="grid w-full max-w-xs gap-1 text-xs font-medium text-muted-foreground"><span>Location category</span><NativeSelect defaultValue="all" className="w-full"><NativeSelectOption value="all">All categories</NativeSelectOption><NativeSelectOption value="retail">Retail</NativeSelectOption><NativeSelectOption value="food">Food & beverage</NativeSelectOption></NativeSelect></label><RankedBars data={[...locationVisits]} valueLabel="Customers" labels="beside" sort="none" share={false} axis={false} height={88} label="Location visits" /></div></ChartCard></PackageChartBoundary>
  </section>
}

interface IndividualHcpInsightsProps {
  profile: HcpProfile
}

function IndividualHcpInsights({ profile }: IndividualHcpInsightsProps) {
  const [clinicalView, setClinicalView] = React.useState<"rx" | "dx" | "px">("rx")
  const initials = profile.name.replace("Dr. ", "").split(" ").map((name) => name[0]).join("")
  const clinicalDetails = {
    rx: {
      title: "Prescribing by therapy",
      description: "Example prescription events by therapy · simulated",
      data: [
        { name: "Metformin", value: 100 },
        { name: "Semaglutide", value: 90 },
        { name: "Tirzepatide", value: 156 },
        { name: "Insulin", value: 66 },
      ],
      metrics: [["TRx", "412"], ["NRx", "118"], ["NBRx · 2 years", "62"], ["NRx / TRx", "29%"]],
    },
    dx: {
      title: "Diagnosing activity",
      description: "Example diagnosis events by condition · simulated",
      data: [{ name: "Type 2 diabetes", value: 248 }, { name: "Obesity", value: 142 }, { name: "Hypertension", value: 96 }, { name: "Chronic kidney disease", value: 52 }],
      metrics: [["Dx", "538"], ["New diagnoses", "184"], ["Follow-ups", "219"], ["Diabetes share", "46%"]],
    },
    px: {
      title: "Procedures activity",
      description: "Example procedure events by type · simulated",
      data: [{ name: "HbA1c testing", value: 78 }, { name: "Lipid panel", value: 52 }, { name: "Kidney function", value: 34 }, { name: "Eye exam referral", value: 22 }],
      metrics: [["Px", "186"], ["HbA1c tests", "78"], ["Referrals", "42"], ["Follow-ups", "66"]],
    },
  } as const
  const detail = clinicalDetails[clinicalView]
  const payerData = [{ name: "Commercial", value: 48 }, { name: "Medicare", value: 33 }, { name: "Medicaid", value: 12 }, { name: "Other / unknown", value: 7 }]

  return <div className="grid gap-8">
    <Card aria-labelledby="hcp-profile-heading">
      <CardBody className="flex flex-wrap items-center gap-4">
        <Avatar type="Fallback" size="Large" initials={initials} alt={profile.name} className="bg-primary/10 text-primary" />
        <div className="grid min-w-0 gap-2">
          <div><h1 id="hcp-profile-heading" className="text-xl font-semibold text-foreground">{profile.name}</h1><p className="text-sm text-muted-foreground">Fictional profile · Synthetic NPI {profile.id}</p></div>
          <div className="flex flex-wrap gap-2"><Badge type="Secondary">{profile.specialty}</Badge><Badge type="Secondary">Diabetes &amp; metabolism</Badge><Badge type="Secondary">{profile.location}</Badge><Badge type="Secondary">Example specialty practice</Badge></div>
        </div>
      </CardBody>
    </Card>
    <Card aria-labelledby="hcp-athena-brief-heading" className="border-primary/40">
      <CardBody className="grid gap-3">
        <div className="flex items-center justify-between gap-3"><div><div className="flex items-center gap-2"><LucideSparklesFigma className="size-5 shrink-0" /><h2 id="hcp-athena-brief-heading" className="text-base font-semibold text-foreground">Athena Brief</h2></div><p className="text-sm text-muted-foreground">At-a-glance insights</p></div><Badge type="Secondary" signal="Purple">Simulated</Badge></div>
        <p className="text-sm leading-6 text-foreground"><strong>{profile.name}</strong> is a fictional endocrinology HCP in {profile.location}. Over the simulated 12-month period, the example shows <strong>412 prescriptions</strong>, 538 diagnosis events, and 186 procedure events.</p>
        <p className="text-sm leading-6 text-foreground">Leading recorded examples include Tirzepatide for prescribing, Type 2 diabetes for diagnoses, and HbA1c testing for procedures.</p>
        <p className="text-xs text-muted-foreground">Fictional profile and illustrative clinical activity; not actual HCP data.</p>
      </CardBody>
    </Card>
    <div className="grid gap-4 lg:grid-cols-4">
      <MetricCard label="Specialty" value={profile.specialty} detail="Physician" />
      <HcpStatisticCard label="Prescriptions" value="412" detail="Synthetic TRx · 12 months" delta="+11.9%" sparkline={[286, 302, 301, 314, 306, 332, 351, 344, 371, 389, 376, 412]} />
      <HcpStatisticCard label="Diagnosis events" value="538" detail="Synthetic Dx · 12 months" delta="+8.4%" sparkline={[402, 396, 418, 431, 426, 449, 461, 457, 478, 492, 507, 538]} />
      <HcpStatisticCard label="Procedure events" value="186" detail="Synthetic Px · 12 months" delta="+6.7%" sparkline={[129, 135, 132, 144, 149, 146, 158, 163, 159, 171, 175, 186]} />
    </div>
    <section id="clinical-behavior" className="grid gap-4" aria-labelledby="clinical-behavior-heading">
      <div><h2 id="clinical-behavior-heading" className="text-lg font-semibold text-foreground">Clinical behavior</h2><p className="text-sm text-muted-foreground">Example activity in a care setting · last 12 months</p></div>
      <Card>
        <CardBody className="grid gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-base font-semibold text-foreground">Clinical activity</h3><Tabs value={clinicalView} onValueChange={(value) => setClinicalView(value as "rx" | "dx" | "px")}><TabsList><TabsTrigger value="rx">Prescribing · Rx</TabsTrigger><TabsTrigger value="dx">Diagnosing · Dx</TabsTrigger><TabsTrigger value="px">Procedures · Px</TabsTrigger></TabsList></Tabs></div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="grid gap-2"><div><h4 className="text-sm font-semibold text-foreground">{detail.title}</h4><p className="text-xs text-muted-foreground">{detail.description}</p></div><PackageChartBoundary><RankedBars data={[...detail.data]} valueLabel="Events" labels="beside" sort="none" share={false} axis={false} height={168} label={detail.title} /></PackageChartBoundary></div>
            <div className="grid content-start gap-3"><div><h4 className="text-sm font-semibold text-foreground">{clinicalView === "rx" ? "Prescribing overview" : clinicalView === "dx" ? "Diagnosing overview" : "Procedures overview"}</h4><p className="text-xs text-muted-foreground">Illustrative all-therapy activity · 12 months</p></div><div className="grid gap-3 sm:grid-cols-2">{detail.metrics.map(([label, value]) => <div key={label} className="grid gap-1 rounded-[var(--radius-lg)] border border-border bg-muted/30 p-3"><span className="text-xs text-muted-foreground">{label}</span><span className="text-lg font-semibold text-foreground">{value}</span></div>)}</div></div>
          </div>
        </CardBody>
      </Card>
    </section>
    <div className="grid gap-4 lg:grid-cols-2">
      <PackageChartBoundary><ChartCard title="Payer mix" subtitle="Illustrative share of prescription activity" insight="Commercial coverage accounts for 48% of this fictional HCP's illustrative prescription activity."><RankedBars data={payerData} valueLabel="Share" labels="beside" sort="none" share={false} axis={false} height={180} label="Payer mix" /></ChartCard></PackageChartBoundary>
      <Card><CardHeader title="Care context" description="Illustrative clinical signals" /><CardBody className="grid gap-5 px-4 pb-4"><div className="grid gap-2"><span className="text-sm font-medium text-foreground">Common comorbidities</span><div className="flex flex-wrap gap-2"><Badge type="Outline">Hypertension</Badge><Badge type="Outline">Obesity</Badge><Badge type="Outline">Chronic kidney disease</Badge></div></div><div className="grid gap-2"><span className="text-sm font-medium text-foreground">Example referral specialties</span><div className="flex flex-wrap gap-2"><Badge type="Outline">Primary care</Badge><Badge type="Outline">Nephrology</Badge></div></div></CardBody></Card>
    </div>
  </div>
}

function MediaOpportunities() {
  return <section id="media-opportunities" className="grid gap-4" aria-labelledby="media-opportunities-heading">
    <h2 id="media-opportunities-heading" className="text-lg font-semibold text-foreground">Media opportunities</h2>
    <div className="grid gap-4 sm:grid-cols-2">
      <MetricCard label="Colleagues outside target list" value="12,994" detail="Simulated; may double count" />
      <MetricCard label="Promotional sensitivity" value="67 / 100" detail="Average simulated score" />
    </div>
  </section>
}

function TabInsights({ activeTab, hcpCount }: { activeTab: TabId; hcpCount: number }) {
  if (activeTab === "profile") return <ProfileInsights hcpCount={hcpCount} />
  if (activeTab === "marketing") return <MarketingInsights />
  if (activeTab === "content") return <MediaOpportunities />
  if (activeTab === "location") return <BlueJeanMoments />
  return null
}

function AllInsights({ hcpCount }: { hcpCount: number }) {
  return <div className="grid gap-8"><ProfileInsights hcpCount={hcpCount} /><MarketingInsights /><MediaOpportunities /><BlueJeanMoments /></div>
}

interface ReportSectionProps {
  tab: Exclude<TabId, "profile" | "marketing">
  hcpCount: number
}

function ReportSection({ tab, hcpCount }: ReportSectionProps) {
  const tabLabel = tabs.find((item) => item.id === tab)?.label ?? tab
  return (
    <section id={`${tab}-section`} className="grid gap-4" aria-labelledby={`${tab}-reports-heading`}>
      <h2 id={`${tab}-reports-heading`} className="text-lg font-semibold text-foreground">{tabLabel}</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        {reportData[tab].map((report) => <ReportCard key={report.title} title={report.title} description={report.description} data={createDistribution(report.labels, report.weights, hcpCount)} />)}
      </div>
    </section>
  )
}

export interface HcpProfilePageProps {}

export function HcpProfilePage({}: HcpProfilePageProps) {
  const [selectedIds, setSelectedIds] = React.useState<AudienceId[]>([])
  const [selectedHcpId, setSelectedHcpId] = React.useState<string | null>(null)
  const [decile, setDecile] = React.useState("all")
  const [dateFilter, setDateFilter] = React.useState<DateFilterValue>(defaultDateFilter)
  const [activeTab, setActiveTab] = React.useState<TabId>("profile")
  const [presentationMode, setPresentationMode] = React.useState<PresentationMode>("all-data")
  const [actionBarType, setActionBarType] = React.useState<"Default" | "Filter applied" | "Search">("Default")
  const [activeFilters, setActiveFilters] = React.useState<AudienceFilterId[]>([])
  const [segmentPickerOpen, setSegmentPickerOpen] = React.useState(false)
  const selected = audiences.filter((audience) => selectedIds.includes(audience.id))
  const selectedHcp = hcpProfiles.find((profile) => profile.id === selectedHcpId && profile.audienceIds.some((audienceId) => selectedIds.includes(audienceId)))
  const hcpCount = selected.reduce((sum, audience) => sum + audience.hcpCount, 0)
  const specialtyCount = Math.min(10, selected.reduce((sum, audience) => sum + audience.specialties, 0))
  const subSpecialtyCount = Math.min(18, selected.reduce((sum, audience) => sum + audience.subSpecialties, 0))
  const briefSections = [
    { href: "#audience-at-a-glance", label: "Audience at a glance", summary: "Cardiology represents 35.2% of providers, while California leads the geographic footprint with 5,960 HCPs." },
    { href: "#prescribing-behavior-trends", label: "Prescribing behavior & trends", summary: "The audience generated 149,732 simulated Mounjaro prescriptions, and Meridian Health represents 45% of payer mix." },
    { href: "#media-opportunities", label: "Media opportunities", summary: "There are 12,994 simulated colleagues outside the target list, with an average promotional sensitivity score of 67 out of 100." },
    { href: "#blue-jean-moments", label: "Blue Jean Moments", summary: "Display is the leading simulated active channel with 568 HCPs, followed by OLV at 492." },
  ] as const
  const handleBriefLink = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    const sectionTabs: Record<string, TabId> = {
      "#audience-at-a-glance": "profile",
      "#prescribing-behavior-trends": "marketing",
      "#media-opportunities": "content",
      "#blue-jean-moments": "location",
    }
    if (presentationMode === "tabs") setActiveTab(sectionTabs[href] ?? "profile")
    requestAnimationFrame(() => requestAnimationFrame(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })))
  }

  React.useEffect(() => {
    if (selectedHcpId !== null && selectedHcp == null) setSelectedHcpId(null)
  }, [selectedHcp, selectedHcpId])

  const athenaBrief = <Card aria-labelledby="athena-brief-heading" className="gap-0 p-0">
      <CardBody className="grid gap-4 p-6">
        <div className="flex items-center gap-2"><LucideSparklesFigma className="size-5 shrink-0" /><h1 id="athena-brief-heading" className="text-base font-semibold leading-6 text-foreground">Athena Brief</h1></div>
        <ul className="grid gap-3">
          {briefSections.map((section) => <li key={section.href} className="text-sm leading-5 text-foreground"><span>{section.summary}</span>{" "}<Button asChild type="Link" size="Extra Small" className="inline-flex h-auto px-0 align-baseline"><a href={section.href} onClick={(event) => handleBriefLink(event, section.href)}>{section.label}</a></Button></li>)}
        </ul>
      </CardBody>
    </Card>
  const audienceMetrics = <div className="grid gap-4 lg:grid-cols-3">
    <MetricCard label="HCP count" value={hcpCount.toLocaleString()} detail="Validated NPIs" />
    <MetricCard label="Specialties" value={specialtyCount.toString()} detail="Primary classifications" />
    <MetricCard label="Sub-specialties" value={subSpecialtyCount.toString()} detail="Specialist classifications" />
  </div>
  const presentationToggle = <div className="flex justify-end" role="group" aria-label="Report presentation">
    <Toggle aria-label="Show tabbed reports" iconPlaceholder={null} pressed={presentationMode === "tabs"} onPressedChange={() => setPresentationMode("tabs")}>Tabs</Toggle>
    <Toggle aria-label="Show all reports" iconPlaceholder={null} pressed={presentationMode === "all-data"} onPressedChange={() => setPresentationMode("all-data")}>All data</Toggle>
  </div>
  const removeFilter = (filter: AudienceFilterId) => {
    setActiveFilters((current) => current.filter((item) => item !== filter))
    if (filter === "date") setDateFilter(defaultDateFilter)
    if (filter === "decile") setDecile("all")
    if (filter === "hcp") setSelectedHcpId(null)
  }
  const actionBar = <ActionBar
    types={selectedIds.length === 0 && actionBarType === "Filter applied" ? "Default" : actionBarType}
    onTypesChange={setActionBarType}
    tabs={<AudiencePicker id="segment-selection" label="Segment selection" selectedIds={selectedIds} onChange={setSelectedIds} showLabel={false} open={segmentPickerOpen} onOpenChange={setSegmentPickerOpen} />}
    separator={null}
    button2={false}
    slot3={false}
    buttonGroup={<>
      <ButtonGroup className="h-8 shrink-0 [&>button]:rounded-[var(--radius-lg)] [&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-[var(--radius-lg)]!">
        <Button variant="outline" size="icon" aria-label="Search" aria-expanded={actionBarType === "Search"} onClick={() => setActionBarType(actionBarType === "Search" ? "Default" : "Search")} className="size-8 border-r-0 bg-[hsl(var(--custom-bg-input-30))] p-2 shadow-xs"><Search className="size-4" /></Button>
        <ButtonGroupSeparator className="my-0 h-full w-px self-stretch data-vertical:my-0" />
        <Button variant="outline" size="icon" aria-label="Filters" aria-expanded={selectedIds.length > 0 && actionBarType === "Filter applied"} disabled={selectedIds.length === 0} onClick={() => setActionBarType(actionBarType === "Filter applied" ? "Default" : "Filter applied")} className="size-8 border-x-0 bg-[hsl(var(--custom-bg-input-30))] p-2 shadow-xs"><ListFilter className="size-4" /></Button>
        <ButtonGroupSeparator className="my-0 h-full w-px self-stretch data-vertical:my-0" />
        <Button variant="outline" size="icon" aria-label="More actions" disabled className="size-8 border-l-0 bg-[hsl(var(--custom-bg-input-30))] p-2 shadow-xs"><Ellipsis className="size-4 opacity-50" /></Button>
      </ButtonGroup>
    </>}
    slot2={selectedIds.length > 0 ? <div className="flex w-full flex-wrap items-center gap-2"><AddAudienceFilter activeFilters={activeFilters} onAdd={(filter) => setActiveFilters((current) => current.includes(filter) ? current : [...current, filter])} onApplyDate={setDateFilter} />{activeFilters.includes("date") ? <AppliedAudienceFilter label="date" onRemove={() => removeFilter("date")}><DateFilter value={dateFilter} onChange={setDateFilter} /></AppliedAudienceFilter> : null}{activeFilters.includes("decile") ? <AppliedAudienceFilter label="decile" onRemove={() => removeFilter("decile")}><DecileFilter value={decile} onChange={setDecile} /></AppliedAudienceFilter> : null}{activeFilters.includes("hcp") ? <AppliedAudienceFilter label="individual HCP" onRemove={() => removeFilter("hcp")}><IndividualHcpFilter selectedAudienceIds={selectedIds} selectedHcpId={selectedHcpId} onSelectHcp={setSelectedHcpId} /></AppliedAudienceFilter> : null}</div> : undefined}
    className="w-full"
  />

  if (selectedIds.length === 0) {
    return (
      <main className="mx-auto flex min-h-full w-full max-w-7xl flex-1 flex-col gap-4 pb-4 pt-4">
        {actionBar}
        <section className="flex min-h-0 flex-1 items-center justify-center" aria-labelledby="audience-selection-heading">
          <Empty className="max-w-md flex-none border-0 bg-transparent p-0">
            <EmptyHeader className="w-full max-w-xl">
              <EmptyMedia variant="default" aria-hidden="true"><UsersRound className="size-5" /></EmptyMedia>
              <EmptyTitle id="audience-selection-heading">No audience selected</EmptyTitle>
              <EmptyDescription>Select an audience to see its HCP profile</EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="max-w-md items-stretch text-left">
              <Button type="Default" size="Small" className="self-center" onClick={() => setSegmentPickerOpen(true)}>Select audience</Button>
            </EmptyContent>
          </Empty>
        </section>
        <p className="p-4 text-xs text-muted-foreground">Prototype only · All figures are synthetic and do not represent actual HCPs or live Zeta data.</p>
      </main>
    )
  }

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-4 pb-4 pt-4">
      {actionBar}
      {selectedHcp ? <IndividualHcpInsights profile={selectedHcp} /> : <>{athenaBrief}{audienceMetrics}{presentationMode === "tabs" ? <Tabs orientation="horizontal" className="w-full flex-col" value={activeTab} onValueChange={(value) => setActiveTab(value as TabId)}>
          <TabsList variant="line" aria-label="HCP intelligence views">
            {tabs.map((tab) => <TabsTrigger key={tab.id} value={tab.id} className="data-[state=active]:text-foreground data-[state=active]:after:opacity-100">{tab.label}</TabsTrigger>)}
          </TabsList>
          <section aria-label="Intelligence reports" className="grid gap-4">
            {tabs.map((tab) => <TabsContent key={tab.id} value={tab.id} className="pt-4"><TabInsights activeTab={tab.id} hcpCount={hcpCount} /></TabsContent>)}
          </section>
        </Tabs> : <section aria-label="All intelligence reports" className="grid gap-8"><AllInsights hcpCount={hcpCount} /></section>}{presentationToggle}</>}
    </main>
  )
}
