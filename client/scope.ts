export interface Find {
  kind: string
  /** Which fields to give. When left out, all of the kind's own that you may see. */
  fields?: Array<string> | null
  where?: Where | null
  /** Fields to sort by. `-amount` puts the largest first. Empty values come last either way. */
  order?: Array<string> | null
  /** At most 2,000. 100 when left out. */
  limit?: number | null
  /** The id of the last row you have. */
  after?: Id | null
  /** Rows to pass over, for a list that jumps. */
  skip?: number | null
  /** With each link also `face`, the file with the picture of what it leads to, such as the logo of a company. And with a note that has no title, or one that every note has, `begins`: how its text does. So has a link to one. */
  faces?: boolean | null
  /** Look in the trash instead. */
  trashed?: boolean
}

/** One test on a field, or several joined. A value may be `"me"` for a colleague. A day or a time may be counted from now, in the zone of whoever asks: `"now"`, `"today"`, or the first moment of this `"hour"`, `"week"`, `"month"`, `"quarter"` or `"year"`, and so many hours, days, weeks, months or years from it, such as `"now-2h"`, `"month+1m"` or `"year-1y"`. `"-30d"` alone is counted from today. */
export interface Where {
  all?: Array<Where> | null
  any?: Array<Where> | null
  /** None of these may fit. An empty value fits no test, so a record without one passes. */
  none?: Array<Where> | null
  /** Has this text somewhere in what you may see of it, or in the name of a record that it links to. Each row then says in `matched` where. */
  words?: string | null
  /** A field, or a field of the record it links to, such as `company.customer`. */
  field?: string | null
  /** Equal to this, or to one of these. Of a field that holds several, one in common is enough. */
  is?: unknown | null
  /** Not equal to this, nor to any of these. An empty value passes. */
  not?: unknown | null
  /** Holds this text anywhere, or this choice. */
  has?: string | null
  /** This much or later. */
  from?: unknown | null
  /** Less or earlier than this. */
  before?: unknown | null
  /** This much or less, or this day or an earlier one. */
  to?: unknown | null
  /** Empty, or not. */
  empty?: boolean | null
}

/** A UUID. */
export type Id = string

/** `rests` are the kinds the answer rests on: ask again when one of them is heard of. */
export interface Found {
  /** A list with one for each record: its `id`, and each field that was asked for as its kind has it. A link is `{ id, name }`, and a field of several links `{ count, first }`. */
  rows: unknown
  rests: Array<string>
}

/** A record in a list, whatever part of the list is shown. */
export interface Beside {
  id: Id
  list: Find
}

/** Where it stands there, counted from one, or nothing when it does not. After the last one comes the first. */
export interface Neighbours {
  at?: number | null
  count: number
  before?: Id | null
  after?: Id | null
  rests: Array<string>
}

/** What to work out over the records that fit. */
export interface Total {
  kind: string
  where?: Where | null
  /** One answer for each value of this field, or of a field of the record it links to, such as `company.sort`. A record that has several choices counts for each of them. */
  by?: string | null
  /** For a date or a time: one answer for each stretch, named by its first day where you are. */
  per?: Per | null
  /** Within each of those, one for each value of this field too. The answer calls it `then`. */
  then?: string | null
  then_per?: Per | null
  /** Fields to add up. Money comes as one sum for each currency. */
  sum?: Array<string> | null
  /** What else to work out. The answer has each under both its words, such as `average_amount`. */
  figures?: Array<Figure> | null
  /** Over what lies in the trash instead. */
  trashed?: boolean
}

/** How long a stretch of time is, when an answer is given for each. */
export type Per = | "day" | "week" | "month" | "quarter" | "year" | "weekday" | "month_of_year" | "quarter_of_year"

export interface Figure {
  works: Works
  field: string
}

/** What can be worked out from the values of a field. Empty ones are passed over. */
export type Works = | "average" | "least" | "most" | "different" | "filled" | "yes"

export interface Totals {
  /** A list with one for each value of `by`, or one for all: `{ key, count }`, and each field of `sum` by its name. A key that is a link is `{ id, name }`, and money stands by currency. */
  groups: unknown
  rests: Array<string>
}

/** Words, or the beginnings of words, to look for in every kind. */
export interface Search {
  words: string
  /** Only records of these kinds. */
  kinds?: Array<string> | null
  limit?: number | null
  /** Only what has all of the words, and not also what has some of them. */
  whole?: boolean | null
  /** Records that the caller has opened lately, the latest first. They stand before others that are called alike. */
  lately?: Array<Id> | null
  /** With a note that has no title, or one that every note has, also how its text `begins`. */
  faces?: boolean | null
}

export interface Hits {
  hits: Array<Hit>
}

export interface Hit {
  id: Id
  kind: string
  name: string
  begins?: string | null
}

/** What has changed since `after`, or on one record from the beginning. With `around`, what was linked to it and taken off too, and the files on it. With `before`, the thousand lines before that one, the newest first. With `mine`, what your own latest twenty calls changed, the newest first: each line has the `call` that `undo` takes. A part has a thousand lines at most, or `limit`, and what is closed to you is left out of it: `upto` says where the next one begins. */
export interface Since {
  after?: number | null
  before?: number | null
  record?: Id | null
  around?: boolean
  mine?: boolean
  limit?: number | null
}

export interface Lines {
  changes: Array<Told>
  /** The last line that was looked at, when there can be more: ask for what comes `after` it, or `before` it. */
  upto?: number | null
}

/** A line of history as `by` may see it. */
export interface Told {
  n: number
  at: string
  kind: string
  id: Id
  /** The call it was part of, which `undo` can take back. */
  call?: Id | null
  /** The colleague who did it or let it be done. */
  who?: string | null
  /** The agent, key or import it was done through. */
  via?: string | null
  /** Why Scope did it, when it followed from something else. */
  rule?: string | null
  was?: unknown | null
  now?: unknown | null
}

export interface WhichKinds {
  merge?: boolean
}

export interface Shapes {
  kinds: Array<Kind>
  rests: Array<string>
}

export interface Kind {
  name: string
  words: string
  /** What one of them is called. */
  single?: string | null
  icon?: string | null
  description?: string | null
  /** Where a record opens: `beside` the list or on a `page` of its own. Empty is as each person has it. */
  opens?: string | null
  /** The field that a record is called by. */
  label: string
  may: Array<string>
  /** Which rows the caller may see, in SQL. */
  guarded?: string
  /** How the text of its record `r` begins, in SQL, while what that is called says nothing. Empty for a kind whose name has no `begins=`. */
  begun?: string
  fields: Array<Field>
}

export interface Field {
  name: string
  words: string
  icon?: string | null
  description?: string | null
  type: Holds
  links?: string | null
  choices?: Array<Choice> | null
  /** How a screen writes it. With `as` being `percent` the number is a share: 0.35 is 35 %. */
  shown?: unknown | null
  formula?: string | null
  /** The fields a worked out value comes from. */
  reads?: Array<string> | null
  /** For a phone number: the country in which it needs no code, as two letters. */
  country?: string | null
  /** For a link, what gives the name of the record `o` that it leads to, in SQL, and the test for whether the caller may see that one. For a name that something may stand in for: what the caller is told. */
  called?: string
  open?: string
  /** For a link, what gives the picture of the record `o` that it leads to, in SQL. Empty where nothing that it can lead to has one that the caller may see. */
  face?: string
  /** And how the text of that one begins, where it is a note that is only called a note. */
  begun?: string
  /** Whether two records may not share it. */
  one: boolean
  needed: boolean
  fixed: boolean
  /** Whether every kind has it. */
  common: boolean
  /** Whether the caller may write it. */
  sets: boolean
}

/** What a field holds. */
export type Holds = | "text" | "prose" | "email" | "emails" | "phone" | "phones" | "web" | "money" | "number" | "flag" | "date" | "time" | "choice" | "choices" | "link" | "any" | "links" | "data" | "secret" | "id"

/** One value a choice may have. `is` never changes, and the rest may at any time. */
export interface Choice {
  is: string
  words?: string | null
  color?: string | null
  retired?: boolean | null
  /** What a new record has when nobody says. Of several the first counts, unless the field holds several. */
  usual?: boolean | null
}

export interface Nothing {
}

export interface Me {
  member?: Id | null
  via?: string | null
  roles: Array<string>
  zone: string
}

/** Whether the new screens let whoever asks send from them. It is theirs to ask, and the server refuses nothing because of it. */
export interface ScreensSend {
  sends: boolean
  rests: Array<string>
  letters?: Array<string>
  /** Which of the operations that a page has to know of before it offers them whoever asks may have done. */
  may?: Array<string>
}

export interface Changes {
  changes: Array<Change>
  skip_moved?: boolean | null
}

export interface Change {
  kind: string
  /** The record. To make one, choose a new UUID and set `make`. */
  id?: Id | null
  /** Every record that fits, instead of one. */
  where?: Where | null
  make?: boolean
  /** Fields and their new values. `null` empties a field. */
  set?: unknown | null
  /** Into the trash, or back out of it. */
  trash?: boolean | null
  /** The values you saw in the fields you set. Refused as `moved` if somebody has changed one of them since. */
  from?: unknown | null
}

export interface Changed {
  touched: number
  skipped?: Array<Id>
}

export interface Undo {
  call: Id
  /** Others that are taken back with it, such as two changes of the same field, the one after the other. */
  also?: Array<Id>
  skip_moved?: boolean | null
}

/** What has been taken back. */
export interface Undone {
  touched: number
  skipped?: Array<Id>
  /** What could not come back, in words for whoever asked. */
  says?: string | null
}

/** A change to a part of the text in one field of one record: one of `append`, `prepend` and `replace` at a time, and another is a step of its own. The rest of the text stays as it is, whoever has read how much of it. */
export interface TextChange {
  kind: string
  id: Id
  field: string
  /** Put at its end as it is, so begin with a space or a line break if one belongs there. */
  append?: string | null
  /** Put at its beginning as it is. */
  prepend?: string | null
  /** A piece of the text by its own words, which have to stand there exactly once. */
  replace?: string | null
  /** What comes in the place of that piece. Nothing takes it away. */
  with?: string | null
}

/** How many records were touched. */
export interface Touched {
  touched: number
}

export interface Erase {
  id: Id
  /** Others that go with it, a hundred or so at a time. */
  also?: Array<Id>
}

export interface Jobs {
  jobs: Array<Job>
  rests: Array<string>
}

export interface Job {
  id: Id
  does: string
  /** `waiting`, `under way`, `unsure` or `stopped`. */
  state: string
  why?: string | null
  tries: number
  due?: string | null
  at: string
}

export interface TryAgain {
  job: Id
  /** Whether it goes though some may have it already. Without this a part of a mailing that nobody knows the end of is refused as `taken`, with how many it goes to. */
  once_more?: boolean
}

export interface ThisJob {
  job: Id
}

export interface SearchFrom {
  kind: string
  after: number
}

export interface ActivityTimeline {
  record: Id
  /** For what is older: the `more` of the answer before. */
  before?: number | null
}

export interface ActivityHappenings {
  entries: Array<ActivityEntry>
  more?: number | null
  rests: Array<string>
}

export interface ActivityEntry {
  /** When it was, and for a note when that was that it tells of. */
  at: string
  did: ActivityDid
  /** What it was done to: the record itself, or the note, the task or the file that is linked to it. */
  kind: string
  id: Id
  name?: string | null
  /** The kind of note. */
  sort?: string | null
  who?: string | null
  via?: string | null
  rule?: string | null
  /** What `undo` takes back, the last first. Nothing that came from the old program can be. */
  calls: Array<Id>
  /** Of clicks each is a `link`, with where it led as `now`. */
  fields: Array<ActivityField>
  /** When a mail may have been opened, if nobody has clicked in it. Many programs fetch the pictures in mail by themselves. */
  opened?: string | null
  /** How the sending of a mail went, which is told of nowhere else: one that nobody knows the end of looks like one that has arrived. */
  went?: string | null
  /** It stands as a note, and is what the system before this one logged of its own changes. So it is a change, and nobody said it. */
  logged?: boolean | null
}

export type ActivityDid = | "made" | "changed" | "trashed" | "restored" | "linked" | "unlinked" | "clicked"

/** A link is told with its name, and with nothing when that is closed to you or gone. */
export interface ActivityField {
  name: string
  was: unknown
  now: unknown
}

export interface ActivityCheckNotes {
  after?: number
}

/** What came to a door. */
export interface Visit {
  method: string
  /** What stood where the door's address has names, without `%`. */
  names: Array<string>
  query: string
  /** The header fields as they came, a line each. */
  head: string
  /** In base64, since it may be anything. */
  content: string
}

/** What the visitor gets. `content` is in base64 when `packed` is set. */
export interface Page {
  status: number
  kind?: string
  content?: string
  packed?: boolean
  /** Other header fields, such as `location` and `set-cookie`. */
  head?: Array<Header>
  /** Whether the visitor gets it also when what was to be written could not be, as when they follow a link that is only counted. */
  regardless?: boolean
}

export interface Header {
  name: string
  value: string
}

export interface AgentsAgentAsks {
  client_id: string
  redirect_uri: string
  /** What it wants to be let in to, when it says (RFC 8707). */
  resource?: string | null
}

export interface AgentsAgentSays {
  name: string
  /** Where the browser goes when somebody has said yes. */
  host: string
  /** What `agent.let` takes for it: its id, or what was read at its address, sealed. */
  client_id: string
}

export interface AgentsAgentLet {
  /** As `agent.asks` gave it. */
  client_id: string
  redirect_uri: string
  code_challenge: string
  code_challenge_method: string
  state?: string | null
  /** Whether it may look and nothing else. */
  looks?: boolean
}

export interface AgentsGoThere {
  to: string
}

export interface AgentsKeyMake {
  id: Id
  name: string
  role: string
  /** The SHA-256, in hex, of the key: `scope_` and at least 32 characters that nobody can guess. */
  hash: string
  ends_at?: string | null
}

export interface AgentsKeyRole {
  key: Id
  role: string
}

export interface AgentsKeyEnd {
  key: Id
}

export interface AudienceRecordConsent {
  person: Id
  /** The address as you saw it. Refused if it is another one now. */
  email: string
  /** `newsletters`, or `measuring` for opens and clicks in mailings, or `personal` for those in mail from a colleague. */
  about?: string
  yes: boolean
  /** Where it comes from, such as "Said so at the fair in Malmö". */
  source: string
  /** When they said it, with the zone: `2026-09-14T10:30:00+02:00`. */
  happened: string
}

export interface AudienceAskHolds {
  person: Id
}

/** `yes`, `no` or nothing for each, and the records that it was said to. Each of these alone may say something older. */
export interface AudienceHolding {
  newsletters?: string | null
  measuring?: string | null
  personal?: string | null
  addresses?: Array<Id>
  rests: Array<string>
}

export interface AudienceAskBeneath {
  companies: Array<Id>
}

export interface AudienceBeneath {
  count: number
  rests: Array<string>
}

export interface AudienceAskAudience {
  list: Id
}

export interface AudienceAudience {
  name: string
  people: Array<AudienceReached>
  rests: Array<string>
}

/** Somebody on a list. Each reason is one of `no_address`, `bad_address`, `twice`, `stopped`, `blocked`, `company`, `no_consent`, `said_no`, `private`, `candidate`, `trashed` and `closed`, which is all that is said of somebody whom you may not see, or not see that about. */
export interface AudienceReached {
  id?: Id | null
  name?: string | null
  email?: string | null
  company?: string | null
  blocked_at_company?: string | null
  blocked_for_address?: string | null
  /** Why a newsletter does not go to them. Nothing means that it does. */
  newsletter?: string | null
  /** Why a mailing to business contacts does not go to them. */
  business?: string | null
  /** Set when theirs is an address for tests, for whoever asks what a mail would do. */
  for_tests?: boolean | null
}

/** The lists that follow a view, of those that whoever asks may see. */
export interface AudienceFollowing {
  lists: Array<Id>
  rests: Array<string>
}

export interface AudienceAddToList {
  list: Id
  /** Which people, as `find` takes it. */
  where?: Where | null
  /** Everybody who is on this list, instead. */
  from?: Id | null
}

export interface ColleaguesRoles {
  roles: Array<ColleaguesRoleSums>
  rests: Array<string>
}

export interface ColleaguesRoleSums {
  name: string
  words: string
  kinds: Array<ColleaguesRoleKind>
  /** The operations that it was given by name. */
  does: Array<string>
  /** Whether it may have everything done that is given by name. */
  all: boolean
}

/** What a role comes to for one kind of record. */
export interface ColleaguesRoleKind {
  kind: string
  may: Array<string>
  /** Fields that stay closed to it. */
  hidden: Array<string>
}

export interface ColleaguesLeave {
  member: Id
  /** Who takes over. */
  to: Id
}

export interface CustomersStandings {
  /** With the revision of an earlier answer, ask for just what has changed if possible. */
  after?: number | null
}

export interface CustomersStanding {
  customers: Array<CustomersCustomer>
  rests: Array<string>
  revision: number
  /** When present, replace these customers in the answer of this revision. Otherwise replace the whole list. */
  after?: number | null
}

export interface CustomersCustomer {
  id: Id
  /** Nothing for whoever may see no notes, since each of these says what was noted or that nothing was. */
  stands?: CustomersStands | null
  heard?: CustomersHeard | null
  /** The oldest open task past its deadline that the reader sees. */
  late?: CustomersLate | null
  no_contact?: boolean | null
  placed?: Array<CustomersPlaced>
  /** What was invoiced in each of the last twelve months, this one last, in kronor and without VAT. Only for those who may see sums. */
  months?: Array<number> | null
}

/** A customer stands under the first of these that is true, and that whoever asks could see for themselves: one that rests on what is closed to them would be told as if it were not there. */
export type CustomersStands = | "our_turn" | "may_have_ended" | "ending" | "their_turn" | "out_of_touch" | "in_touch" | "nobody_there" | "not_invoiced" | "new" | "quiet"

/** The latest that somebody said about a customer or somebody there. What a system logged by itself says nothing of where we stand. */
export interface CustomersHeard {
  id: Id
  at: string
  /** Its title, or the first line of what stands in it. */
  line: string
  sort?: string | null
  /** Who said it, when that is known: a colleague, or somebody there. */
  who?: CustomersWhom | null
}

export interface CustomersWhom {
  kind: string
  id: Id
  name: string
}

export interface CustomersLate {
  id: Id
  title?: string | null
  due: string
}

/** Somebody of ours who works there, or who may have ended. */
export interface CustomersPlaced {
  id: Id
  name: string
  may_have_ended: boolean
  /** The last day there, when somebody has written it. */
  until?: string | null
}

export interface CustomersCheckAddresses {
  after?: number
}

export interface CustomersIntroduction {
  email: string
  given?: string
  family?: string
  phone?: string
  title?: string
  company?: Id | null
  new_company?: string
  /** True only when the person entering the details chose a different company. */
  choose_company?: boolean
  submission?: Id | null
}

export interface DesignerOpenMail {
  kind: DesignerWritten
  id: Id
}

export type DesignerWritten = | "draft" | "design"

export interface DesignerOpened {
  id: Id
  name: string
  trashed: boolean
  /** Which version this is. A save says which one it builds on. */
  revision: number
  content: unknown
  /** Of a mail: the design that it follows, and all of that. */
  design?: Id | null
  design_name?: string | null
  look?: unknown | null
  /** How many mails follow that design, with this one. */
  used_by: number
  ground?: string | null
  list?: Id | null
  /** Of a design: the mails that follow it and have not gone, with their sections. */
  followers: Array<DesignerFollowed>
}

export interface DesignerFollowed {
  name: string
  sections: unknown
}

export interface DesignerSaveMail {
  kind: DesignerWritten
  id: Id
  /** The version that it builds on. */
  revision: number
  /** A UUID for the window, and how many times it has saved. A later save of the same window goes on from its own earlier ones. */
  editor: Id
  sequence: number
  name: string
  content: unknown
}

export interface DesignerSavedMail {
  revision: number
}

export interface DesignerDrawMail {
  kind: DesignerWritten
  id: Id
  /** What stands in the fields. Somebody invented, when left out. */
  values?: DesignerValues | null
  /** Has each section, column and part say which it is, for a window that lays something over them. */
  marks?: boolean | null
}

/** What stands in the fields for one of those who get it. A field that is empty has what the mail says instead. */
export interface DesignerValues {
  first_name?: string | null
  company?: string | null
  title?: string | null
  owner_name?: string | null
  month?: string | null
  booking_link?: string | null
}

export interface DesignerSeen {
  subject: string
  preheader: string
  html: string
  text: string
  misfits: Array<DesignerMisfit>
}

/** A part without room in its column, on a computer or only on a phone. */
export interface DesignerMisfit {
  part: string
  phone: boolean
}

export interface DesignerAskHistory {
  design: Id
}

export interface DesignerVersions {
  versions: Array<DesignerVersion>
}

/** A design as it was until somebody began to change it. To bring it back is to save it once more. */
export interface DesignerVersion {
  revision: number
  name: string
  content: unknown
  until: string
  by?: string | null
}

export interface DesignerAddPicture {
  /** The SHA-256 of all of it, in hex. */
  sha: string
  /** Without one it is not offered to anybody else, as when it was cut out of another. */
  name?: string | null
  /** Which part this is, from 0, and how many there are. */
  part: number
  parts: number
  /** In base64. */
  data: string
}

export interface DesignerAdded {
  sha: string
  name?: string | null
  /** Whether all of it has come. */
  whole: boolean
}

export interface FilesUpload {
  id: Id
  /** From zero, 1,048,576 bytes each except the last. */
  part?: number
}

export interface FilesLink {
  url: string
  until: string
}

export interface FilesPut {
  id: Id
  text?: string | null
  /** For code, base64 instead of text. Use file.upload for larger parts. */
  bytes?: string | null
  part?: number
}

export interface FilesStored {
  id: Id
  size: number
}

export interface FilesRead {
  id: Id
  /** Ask explicitly for the download link instead of a preview. */
  link?: boolean
  /** For code, base64 for just this part, counting from zero. */
  part?: number | null
}

export interface FilesContents {
  name: string
  type: string
  size: number
  text?: string | null
  image?: string | null
  bytes?: string | null
  more?: string | null
  download?: FilesLink | null
}

export interface FilesFinish {
  id: Id
  /** The record it is on. */
  on: Id
  /** How many bytes were sent. */
  size: number
  /** Whether it becomes the picture of that record, or the logo when that is the setting `logo`. */
  picture?: boolean
  /** For a reply or a note that is still being written about that record: the file is kept, and nobody else sees it until `reply.write` takes it, or until this is said once more with the note that it stands in. */
  draft?: boolean
}

export interface FilesGone {
  files: Array<Id>
}

export interface FilesDropPicture {
  of: Id
}

export interface FilesPictures {
  /** Records of any kind, at most 2,000. */
  of: Array<Id>
}

export interface FilesSeen {
  pictures: Array<FilesPicture>
  rests: Array<string>
}

export interface FilesPicture {
  of: Id
  file: Id
}

/** What stands around every page of the new screens, in one answer. */
export interface FilesHouse {
  name?: string | null
  logo?: Id | null
  /** Of colleagues, by their ids. */
  faces: Array<FilesPicture>
  first?: MenuFirst
  rests: Array<string>
}

/** Only the first menu and the usual columns depend on these. Saved choices and the list of all places stay available. */
export interface MenuFirst {
  consulting?: boolean
  hiring?: boolean
  alone?: boolean
  no_customers?: boolean
  classified?: boolean
}

export interface FilesWanted {
  /** All that have none yet when nobody is named, which is for what went wrong. */
  companies?: Array<Id>
}

export interface FormsSortForm {
  submission: Id
}

export interface FormsFormLetter {
  /** The form that it is of, which says from where it goes. */
  form?: Id | null
  /** Or the shared mailbox that it goes from. */
  from?: Id | null
  subject: string
  /** Plain words, in which `{{firstName|there}}` is the first name, or `there` for somebody who gave none. */
  text: string
  /** Whoever it is shown for. Without one it is as for somebody who gave no name. */
  name?: string
}

export interface FormsFormLetterLooks {
  from: MailPerson
  subject: string
  html: string
  text: string
}

/** Somebody a mail is from or to. */
export interface MailPerson {
  address: string
  name: string
}

export interface FormsTried {
  to: string
}

export interface LettersSendLetter {
  letter: Id
}

export interface FormsAssignForm {
  submission: Id
  /** The colleague who is to answer. */
  to: Id
}

export interface FormsDealForm {
  submission: Id
  /** The company and the form when it is left out. */
  name?: string | null
  /** You when it is left out. */
  owner?: Id | null
}

export interface FormsDealMade {
  deal: Id
}

export interface GmailConnect {
  /** `read`, `send`, `sort`, or several of them with a space between. `mail` is to read and to send. */
  purpose: string
  /** For sorting: ask to change labels too, and not only to read. */
  changes?: boolean
  /** Where the writer is waiting. The letter itself never leaves the browser. */
  back?: string | null
}

export interface GmailThere {
  url: string
  /** What the address asks for, and what takes a trip of its own, since it goes through another Google project. What is set up for neither is in neither. */
  asks?: Array<string>
  apart?: Array<string>
  /** The mailbox that is meant. */
  account?: string
  rests?: Array<string>
}

export interface GmailDisconnect {
  connection: Id
  /** And all else that you have connected at that address. */
  whole?: boolean
}

export interface GmailFinishing {
  finishing?: string | null
}

export interface InboxSince {
  notes?: boolean
  at?: string
  id?: number
}

export interface InboxAnswerContact {
  proposal: Id
  add: boolean
  undo?: Id | null
}

export interface InboxInbox {
  /** Only this kind, e.g. thread for conversations, reply for failed answers, task, deal, application or submission. */
  kind?: string | null
  /** Group a review with its task, and use the applicant or visitor and the job or form as their names. */
  together?: boolean | null
  /** Ask separately for just the people who might be contacts of yours. */
  contacts?: boolean | null
}

export interface InboxContents {
  /** Also those that are set aside or dismissed, which say so. */
  items: Array<InboxItem>
  /** How many wait and are not read. */
  unread: number
  /** Kinds of record that you may see, but not all that the inbox has to know of them. */
  missing: Array<string>
  rests: Array<string>
}

export interface InboxItem {
  /** Its name here, such as `task:` and the id. */
  what: string
  kind: string
  id: Id
  title: string
  /** Whom or what it is about: a person and their company, the form, the opening. */
  about: string
  /** Whom a task is about. */
  person?: Id | null
  /** Its state or stage, in the words that the company uses. */
  state: string
  /** When it came, or last changed. */
  at?: string | null
  /** When it should be done, where there is such a time. */
  due?: string | null
  late: boolean
  /** What it stands for now. Dismissed as this, it is away until something about it changes. */
  facts: string
  read: boolean
  until?: string | null
  dismissed: boolean
  /** What an answer said that did not leave, so that it can be sent now. Then `about` says why it did not. */
  text?: string | null
  /** The file with the logo of the company that it is about, for whoever asks for all of it together. */
  face?: Id | null
  /** The company of a proposed contact. */
  company?: Id | null
  /** The address of an applicant or proposed contact. */
  email?: string | null
  /** The name as it was written, where the title is another: the application's own, or that of the form. It can be found by that too. */
  written?: string | null
  /** Mark this task in the same call as the review, using its own facts for dismissal. */
  along?: InboxAlong | null
}

export interface InboxAlong {
  what: string
  facts: string
  review_read?: boolean
  task_read?: boolean
}

export interface InboxMark {
  /** The item's name, such as `task:` and the id. */
  what: string
  read?: boolean | null
  /** Set aside until then. */
  until?: string | null
  /** Dismissed as this, which is what the item has as its `facts`. */
  dismissed_as?: string | null
  /** Into the inbox again, from wherever it was put away. */
  back?: boolean
  /** When undoing a mark, leave a later choice alone. */
  call?: Id | null
}

export interface KleerNight {
  /** Only write down what it would change. */
  trial?: boolean
  /** The day to take it for, such as `2027-01-01`, when a night that has been is played again. Otherwise it is today. */
  day?: string | null
}

export interface LettersConfirm {
  url: string
}

export interface LettersClearReports {
  receipts: Array<LettersReceipt>
}

export interface LettersReceipt {
  queue: string
  receipt: string
}

export interface LettersSettleLetter {
  letter: Id
  /** Whether it arrived. If not, it is sent again. */
  arrived: boolean
  /** The `handed_at` that it had when you looked. Refused as `moved` when it has been handed over once more since. */
  handed_at?: string | null
}

export interface MailBegin {
  id: Id
  with_contacts?: boolean | null
}

export interface MailBegun {
  rests?: Array<string>
  /** The people behind the suggested addresses, including a sole contact. */
  contacts?: Array<MailAddressee>
  /** The address that you send from, or else why you cannot. */
  sends?: string | null
  no_sending?: string | null
  /** The mailbox that can be searched, or else why it cannot. */
  reads?: string | null
  no_reading?: string | null
  senders: Array<MailSender>
  to: Array<string>
  /** Those at the company who can be chosen, when there are several. */
  people: Array<MailPerson>
  /** The latest mail that can be answered. */
  threads: Array<MailEarlier>
  /** Yours that nobody knows the end of. */
  unsure: Array<MailEarlier>
}

export interface MailAddressee {
  id: Id
  address: string
}

/** An address that Gmail lets somebody send from. */
export interface MailSender {
  address: string
  name: string
  reply_to: string
  usual: boolean
  signature?: MailSignature | null
}

export interface MailSignature {
  text: string
  picture: boolean
  stamp: string
}

export interface MailEarlier {
  note: Id
  subject: string
  at?: string | null
}

export interface MailTracking {
  about: Id
  to: string
}

export interface MailFooter {
  below: string
  rests: Array<string>
}

/** A mail as it is being written. */
export interface MailDraft {
  /** The record that was open. */
  about: Id
  /** One of the addresses that Gmail lets you send from. Without one it is the usual one there. */
  from?: string | null
  to: Array<string>
  cc?: Array<string>
  subject: string
  text: string
  /** The note with the mail that this one answers. */
  answers?: Id | null
  /** Ask whoever gets it whether you may see when they open your mail and click on its links. Only where the review said `ask`. */
  asks?: boolean
}

export interface MailReview {
  mail: MailReviewed
  /** Says that this was reviewed. */
  seal: string
  /** How the recipient sees it, when it has a signature. */
  page?: string | null
  /** `added`, `in_text` when it stood there already, `none`, `unread` when Gmail is not connected for reading, or `unreadable`, or `no_picture` when one of its pictures cannot come along. Then the mail goes without it. */
  signed: string
  /** The mail that it answers, and whether that is known to the recipient's mail program. If not it looks like a new conversation. */
  answers?: MailAnswered | null
  links: Array<MailProposed>
  /** When you sent one with the same subject within the last hour. */
  just_sent: Array<string>
  /** Those who want no mailings, as they or a colleague have said. A personal mail may still go to them. */
  no_mailings: Array<string>
  /** Whether opens and clicks are counted, when it goes to one person alone: `yes` when they have agreed, `no` when they do not want it, and `ask` when they have not said. */
  counted?: string | null
  /** When they were asked last, if they have not answered. */
  asked_at?: string | null
  /** What stands below the mail about that, for them alone. */
  below?: string | null
}

/** What was reviewed, and what goes. Send it back as it is. */
export interface MailReviewed {
  /** The note that it becomes. One review becomes at most one mail. */
  note: Id
  draft: MailDraft
  from: string
  from_name: string
  reply_to: string
  /** All of it in plain words, the signature too. */
  said: string
  /** Stands for the signature with its pictures. */
  signature: string
  /** `asks` when the recipient is asked about opens and clicks, `counts` when they have agreed and theirs are counted, and otherwise nothing. */
  measuring?: string
  /** Who has answered the same mail already and when, in a sentence, and which answer that is. It goes all the same when it is sent back with these in it. */
  answered?: string
  after?: Id | null
}

export interface MailAnswered {
  subject: string
  known: boolean
}

/** A record that the mail can be kept on. */
export interface MailProposed {
  id: Id
  kind: string
  name: string
  /** Why it is here: `open`, `its_company`, `its_contact`, `in_mail`, `company_of_somebody`, or `same_thread`. */
  why: string
  /** Whether it is ticked from the beginning. */
  usual: boolean
  /** A mail with somebody who has applied for a job here is not put on a company unless somebody wants that. */
  recruiting: boolean
}

export interface MailWrite {
  /** The `mail` and the `seal` of a review, as they came. */
  mail: MailReviewed
  seal: string
  /** The records that it is kept on: people, companies and deals. */
  links: Array<Id>
  /** A deliberate repeat after being told when the same mail was sent. */
  once_more?: boolean
}

/** A record that a mail is about: a `person`, a `company` or a `deal`. */
export interface MailAbout {
  id: Id
}

export interface MailSettle {
  note: Id
  /** Whether it stands among what you have sent in Gmail. */
  sent: boolean
}

export interface MailFind {
  note: Id
  gmail: string
}

export interface MailSearchMail {
  /** Words, or Gmail's own language: `from:kim@example.com newer_than:30d`. */
  text: string
  /** The `next` of the last answer. */
  after?: string | null
}

export interface MailHits {
  hits: Array<MailHit>
  next?: string | null
}

export interface MailHit {
  id: string
  thread: string
  from: string
  to: string
  subject: string
  at?: string | null
  begins: string
}

export interface MailOpen {
  /** The record that was open. */
  about: Id
  /** One of these: a message in Gmail, a whole conversation there, or the source of a mail from anywhere. */
  message?: string | null
  thread?: string | null
  source?: string | null
}

export interface MailOpened {
  mails: Array<MailKept>
  /** Where the mail was found, which is kept with it. */
  found_in: string
  links: Array<MailProposed>
  /** Those in it who are nobody here yet. */
  strangers: Array<MailStranger>
}

export interface MailKept {
  /** Send it back as it is to have it kept. */
  mail: MailMessage
  /** `received`, `sent`, or `internal` between colleagues. */
  direction: string
  /** The note, when it is kept already. */
  note?: Id | null
}

/** A mail as far as it is kept. */
export interface MailMessage {
  /** The id that the mail has, or one made from its contents when it has none. */
  id: string
  /** The id of the first in the conversation. */
  thread: string
  subject: string
  at?: string | null
  from?: MailPerson | null
  to: Array<MailPerson>
  cc: Array<MailPerson>
  text: string
  files: Array<MailEnclosed>
}

/** A file that came with a mail. Only that it was there is kept. */
export interface MailEnclosed {
  name: string
  bytes: number
}

export interface MailStranger {
  address: string
  name: string
  company?: Id | null
}

export interface MailLog {
  /** Mails as `mail.open` gave them. */
  mails: Array<MailKept>
  found_in: string
  /** People, companies and deals to keep them on. */
  links?: Array<Id>
  /** Those in the mail who are to be made people here. */
  people?: Array<MailNewPerson>
}

export interface MailNewPerson {
  address: string
  given: string
  family: string
  company?: Id | null
}

export interface MailLogged {
  /** How many are new here. */
  kept: number
  /** How many were here already, and how many links they got. */
  again: number
  linked: number
  /** How many people were made. */
  people: number
}

export interface MailKeptPage {
  after?: Id | null
  /** For an open customer, ask only about the notes already on the page. */
  only?: Array<Id>
  /** In settings, include colleagues whose copies may be withdrawn after they leave. */
  former?: boolean
}

export interface MailKeeping {
  allowed: boolean
  on: boolean
  stale: boolean
  notes: Array<Id>
  more: boolean
  held?: number
  former: Array<Id>
  rests: Array<string>
  former_mail?: Array<MailFormerMail>
}

export interface MailFormerMail {
  id: Id
  name: string
  held: number
  removable: boolean
}

export interface MailAutomatic {
  on: boolean
  connection: Id
}

export interface MailRemoveAuto {
  /** With a note, make its whole conversation private. Otherwise take back your own contributions, leaving everybody else's and all manual mail. */
  note?: Id | null
  all?: boolean
  /** Only for a colleague who left or whose connection ended. */
  member?: Id | null
}

export interface MailRemoving {
  ticket: Id
  held: number
  finishing?: string | null
}

export interface MailRemoval {
  /** The returned ticket or the unique call id of the removal, for Undo. */
  ticket: Id
}

export interface MailTakingBack {
  member: Id
  note?: Id | null
  ticket: Id
  keys?: Array<string>
}

export interface MailboxFetchMail {
  /** What Resend calls it. */
  mail: string
  /** Whom it was for. */
  to: Array<string>
}

export interface MailboxSenders {
  senders: Array<MailboxAs>
}

export interface MailboxAs {
  address: string
  name: string
  /** Whether it is your own, and signed with your name. */
  own: boolean
}

export interface MailboxWriteReply {
  thread: Id
  /** One of the addresses in `reply.senders`. */
  from: string
  text: string
  /** Others in the message who get it too. Nobody else can be written to from here. */
  also?: Array<string>
  /** Files that you have put on the conversation. They go with it, and stand on the reply from then on. */
  files?: Array<Id>
  /** Whether it goes though a colleague was the last to answer the message, or you have just sent the same text. Without this it is refused as `taken`, with who that was and when. */
  once_more?: boolean
}

/** The reply as it goes. */
export interface MailboxWrittenReply {
  reply: Id
  from: MailPerson
  to: MailPerson
  also: Array<MailPerson>
  answers_go_to: string
  subject: string
  html: string
  text: string
  files: Array<string>
  /** Who was the last to answer the message and when, in a sentence, when somebody has. */
  answered?: string | null
}

export interface MailboxSettleReply {
  reply: Id
  /** Whether it went. If not, it is sent again. */
  arrived: boolean
  /** The `handed_at` that it had when you looked. Refused as `moved` when it has been handed over once more since. */
  handed_at?: string | null
}

export interface MailingsLookMailing {
  draft: Id
  /** The chosen sender, or the first in the list when left out. */
  from?: string | null
  /** When it will go, with a zone, as in `mailing.write`. */
  at?: string | null
}

export interface MailingsLook {
  list?: Id | null
  /** What the list is called, and who is on it. */
  name: string
  people: Array<AudienceReached>
  /** Why the list cannot be used at all. */
  refused?: Refusal | null
  ground?: string | null
  /** How many get it with the kind that is chosen, or of either while none is. */
  gets: number
  /** Set when it only goes to those of them that are addresses for tests, and how many of these are on the list. */
  only_tests?: number | null
  /** What stands in the way: `customers`, `off`, `under_way`, `no_sender`, `no_subject`, `empty_subject`, `lost_picture` or `heavy`. */
  stops: Array<string>
  /** The first recipient whose subject would be empty, and the first missing picture, if any. */
  empty_subject?: string | null
  lost_picture?: string | null
  senders: Array<LettersSender>
  /** Where a test may go, with the caller's own address first. */
  tests: Array<string>
  /** How many people a mailing goes to at most. */
  most: number
  first?: MailingsFirst | null
  subject: string
  /** Stands for everybody who gets it and for all that it says. `mailing.write` takes it for fifteen minutes. */
  seen: string
}

/** The answer when the answer is no, and then nothing has happened. Some say more. `moved`: something changed since you looked, so look again. `busy`: ask again in a moment. `unset`: the company has not filled in a setting that it needs. `unsure`: it was started, and nobody knows how it ended. `late`: its `until` is over, so it was not done and never will be. `done`: it was done before, and its answer is no longer kept. */
export interface Refusal {
  code: Code
  /** What to tell a person. */
  sentence: string
  /** The field it is about. */
  field?: string | null
  /** The record it is about, or the one in the way. */
  record?: Id | null
  /** The rule in the database that said no, until its own sentence is put in place. */
  constraint?: string | null
  /** What an agent does about it, by the names of what it can call. */
  next?: string | null
}

export type Code = | "invalid" | "signed-out" | "forbidden" | "unknown" | "taken" | "moved" | "unsure" | "late" | "done" | "busy" | "unset" | "broken"

/** What letters may come from: one address and the name it goes by, or every address in a domain, and then `address` has no `@`. */
export interface LettersSender {
  address: string
  name: string
}

export interface MailingsFirst {
  name?: string | null
  email: string
  values: DesignerValues
}

export interface MailingsMailing {
  mailing: Id
}

/** The page as it went, or `body`, which is what somebody had written in the program before this one. */
export interface MailingsShownMailing {
  subject: string
  name?: string | null
  email: string
  html: string
  body?: string | null
}

export interface MailingsStanding {
  /** `off`, `test` or `on`. */
  mode: string
  turned_at?: string | null
  turned_by?: string | null
  waiting: number
  /** How many addresses are set up for tests. */
  tests: number
  may_turn_on: boolean
  /** Which of these whoever asks may have done: `mailing.write`, `mailing.test`, `mailing.move`, `mailing.stop`, and `mailing.customers`, which is to send to others than ourselves. */
  may: Array<string>
}

export interface MailingsWriteMailing {
  draft: Id
  /** One of the `senders`. */
  from: string
  /** When it goes. Now, when left out. */
  at?: string | null
  /** From `mailing.look`. */
  seen: string
}

export interface MailingsTestMailing {
  draft: Id
  to: string
  from: string
}

export interface MailingsMoveMailing {
  mailing: Id
  /** The goes_at that was shown when the new time was chosen. Older pages are asked to reload. */
  from?: string | null
  at: string
}

export interface MailingsTurn {
  /** `off`, `test` or `on`. */
  to: string
  /** What becomes of copies that wait and could go now: `send` or `cancel`. Asked for when there are some. */
  waiting?: string | null
}

export interface MailingsSendMailing {
  mailing: Id
  to: Array<MailingsGets>
  /** The start of an earlier handover that a colleague asked to try again. */
  uncertain_since?: string | null
}

/** Somebody that a mailing is to go to. Their address stands here only as its hash, which is enough to see whether it is still the one that somebody saw when they pressed. An address for tests may be nobody's. */
export interface MailingsGets {
  person?: Id | null
  key: string
}

export interface ManyMerge {
  kind: string
  /** The one that stays. */
  into: Id
  /** At most eight others. */
  from: Array<Id>
  /** Only a record in this merge can give a field. Its value may be empty. Name just one field of a group. */
  take?: Array<ManySource>
}

export interface ManySource {
  field: string
  record: Id
}

export interface ManyAlike {
  kind: string
  /** Only what may be the same as this one. */
  id?: Id | null
}

export interface ManyPairs {
  pairs: Array<ManyPair>
  rests: Array<string>
}

export interface ManyPair {
  one: Id
  other: Id
  names: Array<string>
  why: Array<string>
}

export interface ManyAllAbout {
  person: Id
}

export interface ManyDossier {
  /** First the person and those who were merged into them. */
  parts: Array<ManyKept>
  history: Array<Told>
  rests: Array<string>
}

/** Records of one kind that have the same end, with every field that you may see. */
export interface ManyKept {
  kind: string
  ends: ManyEnds
  why?: string | null
  rows: unknown
}

/** What becomes of a record when the person is erased. */
export type ManyEnds = | "goes" | "shared" | "named" | "loses" | "stays"

export interface ManyForget {
  person: Id
  /** Those that are about others too, or only name them, and go all the same. */
  erase: Array<Id>
  /** Those of them that stay. Whatever is about the person has to be taken out first. */
  keep: Array<Id>
}

export interface PreparedStatus {
  on: boolean
  used?: PreparedUse | null
  calls?: number | null
  budget?: number | null
  price?: number | null
}

export interface PreparedUse {
  day: string
  calls?: number
  cost?: number
  wrong?: number
}

export interface PreparedAsk {
  /** company, person, deal or thread with a record, day for your own morning, or customers for the current accounts. */
  kind: string
  record?: Id | null
}

export interface PreparedProposal {
  /** off, empty, missing, ready, limited or unavailable */
  state: string
  revision?: string
  lines?: Array<PreparedLine>
  facts?: PreparedFacts | null
  customers?: Array<PreparedCustomer>
  draft?: string
  flagged?: boolean
  read?: boolean
  rests?: Array<string>
}

export interface PreparedLine {
  text: string
  sources: Array<PreparedCitation>
}

export interface PreparedCitation {
  kind: string
  id: Id
  at: string
  quote: string
  sort?: string | null
}

export interface PreparedFacts {
  lists?: PreparedLists | null
  since: string
  changed: number
  waiting: number
  late: number
}

export interface PreparedLists {
  changed?: Find | null
  waiting?: Find | null
  late?: Find | null
}

export interface PreparedCustomer {
  id: Id
  name: string
  /** late, waiting, quiet (no contact for 30 days), or no_contact. Empty if nothing visible needs attention. */
  reasons: Array<string>
}

export interface PreparedState {
  state: string
}

export interface PreparedSeen {
  kind: string
  revision: string
}

export interface PreparedWrong {
  kind: string
  record?: Id | null
  revision: string
  undo?: boolean
}

export interface PreparedTarget {
  kind: string
  record: Id
  on_arrival?: boolean
}

/** What a page knows of itself when somebody says that something is wrong on it. */
export interface ProductionTells {
  /** The address of the page, without what stands behind a question mark, which can be what somebody has looked for. */
  page: string
  presses?: string
  stopped?: string
  version?: string
  browser?: string
  /** The last calls that came to nothing. */
  lost?: Array<ProductionLostCall>
  /** What is wrong, in words, for whoever runs Scope to read: what was tried, and what came of it. */
  words?: string
}

export interface ProductionLostCall {
  at: string
  call: Id
  does: string
  code: string
}

export interface ProductionStanding {
  /** When the last whole backup was made, if anybody has told of one, and how much it held. */
  backup?: string | null
  backup_bytes?: number | null
  /** How much there is in the database now. */
  bytes: number
  records: number
}

export interface RecruitmentChangesOfStage {
  opening?: Id | null
}

export interface RecruitmentMoves {
  moves: Array<RecruitmentMove>
  rests: Array<string>
}

export interface RecruitmentMove {
  n: number
  at: string
  application: Id
  name?: string | null
  was?: string | null
  now?: string | null
  who?: string | null
}

export interface RecruitmentReadSealed {
  /** The application or the person. */
  about: Id
}

export interface RecruitmentNotes {
  notes: Array<RecruitmentNote>
  rests: Array<string>
}

export interface RecruitmentNote {
  id: Id
  text: string
  made_at: string
  /** Who wrote it, also when they have left. */
  by?: string | null
  /** When it was first written, if that was somewhere else. */
  written?: string | null
}

export interface RecruitmentEraseNote {
  note: Id
}

export interface RecruitmentThisCase {
  application: Id
}

export interface RecruitmentAnswers {
  answers?: RecruitmentAnswered | null
  rests: Array<string>
}

/** What an applicant wrote, and how it came. */
export interface RecruitmentAnswered {
  received: string
  form?: string | null
  /** Without what stands after `?`. */
  page?: string | null
  /** What was filled in, by the names that the website uses. */
  said: unknown
  /** What the website put there for itself, by name only. */
  withheld: Array<string>
  /** How it stands with the answer that they got at once, when their form gives one, or why none went. */
  answer_state?: string | null
  unanswered?: string | null
}

export interface ShapeUses {
  kind: string
  /** Only this field, and then its choices one by one. */
  field?: string | null
}

export interface ShapeUsed {
  /** How many records of the kind there are, without those in the trash. */
  records: number
  fields: Array<ShapeFieldUse>
  /** The fields of other kinds that lead to this one, such as `deal.company`. */
  links: Array<string>
}

export interface ShapeFieldUse {
  field: string
  /** How many records have a value in it. */
  filled: number
  /** Views and pages that show it, sort or test by it. Those of somebody's own are only counted. */
  used_in: Array<string>
  private: number
  choices: Array<ShapeChoiceUse>
}

export interface ShapeChoiceUse {
  is: string
  records: number
}

export interface ShapeDropChoice {
  kind: string
  field: string
  is: string
  /** What the records that have it get instead. When left out they get nothing. */
  becomes?: string | null
}

export interface ShapeDropped {
  records: number
  /** The views and pages that went by it. */
  changed: Array<string>
  /** How many views of somebody's own did. */
  private: number
}

export interface SigninWays {
  ways: Array<SigninWayIn>
  rests: Array<string>
}

/** A browser that somebody is signed in with, or an agent that they have let in. */
export interface SigninWayIn {
  id: Id
  /** What an agent calls itself. A browser has none. */
  name?: string | null
  role?: string | null
  browser?: string | null
  address?: string | null
  made_at: string
  used_at?: string | null
  /** Whether it is the one that asks. */
  this: boolean
}

export interface SigninEndWays {
  ways: Array<Id>
}

/** Yourself. It needs no role, so that somebody who has just come in is called by their name. */
export interface SigninProfile {
  id: Id
  /** The session that asks. */
  pass?: Id | null
  given?: string | null
  family?: string | null
  email: string
  title?: string | null
  zone?: string | null
  language?: string | null
  look?: string | null
  size?: string | null
  opens?: string | null
  week?: string | null
  dates?: string | null
  times?: string | null
  numbers?: string | null
  /** Whether you still wait for somebody to give you a role. */
  waits: boolean
  second: boolean
  /** Whether everybody has to have a second factor. */
  second_needed: boolean
  company?: string | null
  /** When those who give access were told that you have come. */
  told?: string | null
  rests: Array<string>
}

/** Your name, and how you want things to look. What is left out stays, and an empty text empties it. */
export interface SigninProfileChange {
  given?: string | null
  family?: string | null
  title?: string | null
  zone?: string | null
  language?: string | null
  look?: string | null
  size?: string | null
  opens?: string | null
  week?: string | null
  dates?: string | null
  times?: string | null
  numbers?: string | null
  places?: Array<string> | null
}

export interface SigninAskEmail {
  email: string
}

export interface SigninAskDomain {
  name: string
  /** Where the letter goes, at that domain. */
  email: string
}

/** A new secret for an app, and the same sealed, which comes back with the first code. */
export interface SigninNewSecond {
  secret: string
  /** What the picture for the phone's camera says. */
  link: string
  kept: string
}

export interface SigninProveSecond {
  kept: string
  code: string
}

export interface SigninDropSecond {
  code: string
}

/** Whether it was done. A wrong code is counted, so it is no refusal. */
export interface SigninChecked {
  sorry?: string | null
}

export interface SigninRecoverSecond {
  member: Id
  /** The SHA-256, in hex, of a code of 16 letters and digits that is drawn and not made up, in capitals. It lasts an hour, and nothing holds back who guesses at it. */
  hash: string
  /** From your own app. */
  code: string
}

export interface SortingPast {
  next?: string
}

export interface SortingPastPage {
  count: number
  people: Array<Id>
  next: string
  approval: string
  retry?: boolean
}

export interface SortingApproved {
  approval: string
}

export interface SortingBroughtIn {
  kept: number
}

export interface SortingListing {
  /** The Gmail that is meant. When another one is connected by now, this says so. */
  connection?: Id | null
  /** Only what is in the inbox. The rest cannot be sorted. */
  inbox?: boolean
}

export interface SortingLatest {
  /** The messages, the latest first. */
  ids: Array<string>
  /** The addresses that are yours in Gmail. `sort.preview` takes them. */
  own: Array<string>
  done: Array<SortingAlready>
}

/** A message that is sorted already, and the labels it got. */
export interface SortingAlready {
  message: string
  keys: Array<string>
}

export interface SortingPreview {
  ids: Array<string>
  own: Array<string>
  /** The labels to decide with, which need not be saved. */
  labels: Array<SortingLabel>
  /** The Gmail that is meant. */
  connection?: Id | null
}

/** A label with what belongs under it. */
export interface SortingLabel {
  key: string
  name: string
  on: boolean
  /** Whether mail with it may leave the inbox. */
  leaves: boolean
  /** Any of these is enough, whatever the model says. */
  rules?: Array<SortingRule>
  /** In the reader's own words. */
  asks?: string
}

/** `from` and `to` (To and Cc) match a whole address, a domain and its subdomains, or the whole part before @. Only `subject` looks for part of the text. */
export interface SortingRule {
  field: string
  contains: string
  /** Mail from a colleague, or from somebody the reader knows, stays in the inbox all the same. */
  careful?: boolean | null
}

export interface SortingPreviewed {
  mails: Array<SortingDecided>
  /** How many could not be read. */
  unread: number
}

export interface SortingDecided {
  /** Send it back to `sort.decide` or `sort.mail` as it is. */
  evidence: SortingEvidence
  verdict: SortingVerdict
  /** Labels that the model has not been asked about for this mail. */
  unasked: Array<string>
}

/** Everything that a decision is made from. */
export interface SortingEvidence {
  mail: SortingEnvelope
  /** Who the sender is in the CRM: `colleague`, `customer`, `candidate`, `partner`, `prospect`, `contact`, somebody the reader has written to (`correspondent`), or `unknown`. */
  sender: string
  seen: SortingSeen
  scores: Array<SortingScore>
}

/** The head of a mail, and the line that Gmail shows of it. */
export interface SortingEnvelope {
  id: string
  thread: string
  from: MailPerson
  /** `direct`, `cc`, or `list` when my address is not in it. */
  to_me: string
  recipients: Array<string>
  at: string
  date: string
  subject: string
  begins: string
  reply: boolean
  inbox: boolean
  starred: boolean
  says: SortingSignals
  category?: string | null
}

/** What the header lines say of where it comes from. */
export interface SortingSignals {
  list: boolean
  automated: boolean
  no_reply: boolean
  calendar: boolean
  from_own_domain: boolean
}

/** What the model made of it, each with how sure it is. */
export interface SortingSeen {
  who: string
  sure_who: number
  what: string
  sure_what: number
  needs_me: number
  now: number
  money: number
  recruiting: number
  many: number
}

/** How well a mail fits what somebody has written of a label of their own. */
export interface SortingScore {
  asked: string
  fits: number
}

/** Where a mail goes, and why. */
export interface SortingVerdict {
  /** The labels, by their key. */
  labels: Array<string>
  /** `labelled`, `alone` when it is better left as it is, or `undecided`. */
  outcome: string
  leaves: boolean
  /** Why it stays in the inbox: `outside` it already, `starred`, `now`, `asked`, `money`, `reply`, `known`, `internal` or `unproven`. Of a mail that was to be sorted and was left alone it is why: `changed` since somebody saw it, `paused`, `outside`, `unread`, or `renamed` when its label has another name in Gmail. */
  held?: string | null
  why: SortingWhy
}

/** What it was taken for, and what gave each label: its `kind`, a `rule` or what was written of the label, `ask`. */
export interface SortingWhy {
  who?: string | null
  what?: string | null
  by: Array<SortingReason>
}

export interface SortingReason {
  key: string
  by: string
}

export interface SortingDecideAgain {
  mails: Array<SortingEvidence>
  labels: Array<SortingLabel>
  ask?: boolean
}

export interface SortingTurnOn {
  /** What the eight labels that everybody has are to be called, in their order, for whoever has none yet. */
  names?: Array<string>
}

export interface SortingSortMail {
  mails: Array<SortingPick>
  /** The labels that it was shown with. When they are others by now, all of it is refused. */
  labels?: Array<SortingLabel> | null
  /** The Gmail that is meant. */
  connection?: Id | null
}

/** A mail that is to be sorted: with labels that somebody chose, or as it was judged in a preview. */
export interface SortingPick {
  message: string
  /** The keys of labels that somebody chose by hand. Then it stays in the inbox. */
  labels?: Array<string> | null
  /** What a preview has found. Nothing of who wrote or about what needs to come along. */
  seen?: SortingSeen | null
  scores?: Array<SortingScore>
  /** Where it was said to go. If it would go anywhere else by now, nothing is done with it. */
  shown?: SortingShown | null
}

export interface SortingShown {
  labels: Array<string>
  leaves: boolean
  /** What they were called, in the order of the labels. */
  names?: Array<string>
}

export interface SortingUndoSorting {
  /** One of them. Without it all are undone, and sorting stops. */
  sorted?: Id | null
}

export interface SortingSettleSorted {
  sorted: Id
  undo: boolean
}

export interface SortingAskHistory {
  /** How many, 40 unless told and 500 at most. */
  limit?: number | null
}

export interface SortingHistory {
  entries: Array<SortingEntry>
  more: boolean
  /** How many can be undone. */
  undoable: number
  rests: Array<string>
}

export interface SortingEntry {
  id: Id
  at: string
  sender: string
  subject: string
  thread: string
  labels: Array<string>
  keys: Array<string>
  left: boolean
  source: string
  /** `meant`, `going`, `done`, `unsure`, `undoing`, `undone` or `kept`. */
  state: string
  held?: string | null
  why?: SortingWhy | null
  known: string
  undoable: boolean
  /** It is `unsure`, and nothing was written down of which labels were there before. So it can only be left as it is. */
  unchecked?: boolean | null
}

/** Without `picks` it is new mail. */
export interface SortingLook {
  connection: Id
  picks: Array<SortingPick>
  run?: string
}

export interface SortingApply {
  connection: Id
}

/** An amount in one currency. Two currencies are never added together. */
export interface Money {
  amount: number
  currency: string
}

/** One thing to have done, in one or more steps. All of it happens or none of it. */
export interface Call {
  steps: Array<Step>
  /** A UUID you choose. Send the same one if you never got an answer: the thing is done once, and you get the first answer. */
  id?: Id | null
  /** What this call is a part of, such as an import in many calls: a UUID you choose, the same in all of them. `undo` can take back all the parts by it. */
  part_of?: Id | null
  /** What it comes through when it is not your own hands, such as `import`. History says so, and rules treat it so. */
  through?: string | null
  /** Show what would change, and change nothing. */
  preview?: boolean
  /** The `seen` of a preview with the same `id`. Refused as `moved` if anything else would happen now. */
  expect?: string | null
  /** Until when it counts, by Scope's clock, which a preview tells in `at`. After that it is refused as `late`, and nothing with its id is ever begun, whatever comes later. What was done in time is answered as it was. So whoever lost an answer sends the same again and knows: it is done, or it never will be. With a moment that is over it is only that question, and takes back what has not come yet. */
  until?: string | null
  /** Long texts whole. An agent otherwise reads the beginning of each, with how long all of it is. */
  whole?: boolean
}

export interface Step {
  do: string
  with?: unknown
}

export interface Answer {
  /** The call, which `undo` can take back. */
  id: Id
  /** One for each step. */
  answers: unknown
  /** What changed, with what followed by rule. The first thousand lines. */
  changes: Array<Told>
  /** What was left to be done afterwards. One that fails for good comes to your inbox. */
  later: Array<Later>
  /** Stands for exactly these changes. */
  seen?: string | null
  /** When this was shown and not done, by Scope's clock. The `until` of the call that does it is reckoned from here. */
  at?: string | null
  /** What of it has not happened yet, and how it is stopped until then. */
  waits?: string | null
}

export interface Later {
  id: Id
  steps: unknown
  due: string
}

/** A link as an answer carries it. Write the id alone. */
export interface Linked { id: Id; name: string | null; kind?: string }
/** The records that link here: how many, and the first ten. */
export interface Links { count: number; first: Linked[] }
/** A secret as an answer carries it: whether there is one. Write the text, or null to empty it. */
export type Secret = boolean & { readonly secret: true }
/** What only looks. */
const LOOKS = new Set<string>([
  "find",
  "beside",
  "total",
  "search",
  "changes",
  "kinds",
  "me",
  "screens.sends",
  "jobs",
  "timeline",
  "agent.let",
  "consent.holds",
  "company.beneath",
  "audience",
  "list.follows",
  "roles",
  "customers.standing",
  "draft.open",
  "draft.draw",
  "design.history",
  "file.upload",
  "pictures",
  "house",
  "form.letter",
  "gmail.connect",
  "inbox",
  "mail.tracking",
  "mail.keeping",
  "reply.senders",
  "mailing.look",
  "mailing.shown",
  "mailings.standing",
  "alike",
  "person.all",
  "prepared.status",
  "prepared",
  "production.look",
  "application.moves",
  "sealed.read",
  "application.answers",
  "uses",
  "ways",
  "profile",
  "second.begin",
  "sort.history",
])

/** Everything there is to do. */
export interface Operations {
  /** Rows of one kind that fit a test, in an order. */
  "find": { with: Find, gives: Found, writes: false }
  /** Where a record stands in a list: how many there are, and which ones come before and after it. */
  "beside": { with: Beside, gives: Neighbours, writes: false }
  /** Counts and sums over the records that fit a test, whole or by the values of a field. */
  "total": { with: Total, gives: Totals, writes: false }
  /** Finds records of every kind by words, or the beginnings of words. */
  "search": { with: Search, gives: Hits, writes: false }
  /** What has changed since a line of history, the history of one record, or what you changed yourself lately. */
  "changes": { with: Since, gives: Lines, writes: false }
  /** The kinds of record and fields you may see. */
  "kinds": { with: WhichKinds, gives: Shapes, writes: false }
  /** Who you are here. */
  "me": { with: Nothing, gives: Me, writes: false }
  /** Whether the new screens let you send mail. */
  "screens.sends": { with: Nothing, gives: ScreensSend, writes: false }
  /** Makes records, changes them, and moves them into the trash and back. Kinds, fields, roles, rights and settings are records too. */
  "change": { with: Changes, gives: Changed, writes: true }
  /** Takes back what one call or one import changed and what followed from it, unless somebody has changed it again. */
  "undo": { with: Undo, gives: Undone, writes: true }
  /** Adds to the text in a field of one record, or replaces a piece of it that is named by its own words, without sending or reading the rest. */
  "text.change": { with: TextChange, gives: Touched, writes: true }
  /** Deletes a record for good, with its history. */
  "erase": { with: Erase, gives: Touched, writes: true }
  /** Work that nobody knows the end of, that has been given up, that is under way or that is waiting. */
  "jobs": { with: Nothing, gives: Jobs, writes: false }
  /** Has a job tried again, once somebody has looked. */
  "job.again": { with: TryAgain, gives: Nothing, writes: true }
  /** Leaves a job as it is, for good. */
  "job.drop": { with: ThisJob, gives: Nothing, writes: true }
  /** Stops what a call of yours left to be done, while it waits: a mail that your agent sends is thrown away before it leaves. */
  "job.stop": { with: ThisJob, gives: Nothing, writes: true }
  /** What has happened with a record: who, when, from what to what, and what was linked to it and taken off. */
  "timeline": { with: ActivityTimeline, gives: ActivityHappenings, writes: false }
  /** What an agent that asks to be let in calls itself, and where it is. */
  "agent.asks": { with: AgentsAgentAsks, gives: AgentsAgentSays, writes: false }
  /** Lets an agent in, to do as you what you may do, or only to look. Only a colleague does this, signed in as themselves: no agent and no key. */
  "agent.let": { with: AgentsAgentLet, gives: AgentsGoThere, writes: false }
  /** Makes a key with a role, for a program of the company's own. The secret stays with whoever makes it, and only its hash is sent here. Only a colleague does this, signed in as themselves: no agent and no key. */
  "key.make": { with: AgentsKeyMake, gives: Nothing, writes: true }
  /** Gives a key another role. Only a colleague does this, signed in as themselves: no agent and no key. */
  "key.role": { with: AgentsKeyRole, gives: Nothing, writes: true }
  /** Ends a key. */
  "key.end": { with: AgentsKeyEnd, gives: Nothing, writes: true }
  /** Writes down that a person has said yes or no to mailings, or to being measured, with where that comes from. */
  "consent.record": { with: AudienceRecordConsent, gives: Nothing, writes: true }
  /** What a person said last to mailings and to being measured, which holds for their mail address under either spelling of its domain. */
  "consent.holds": { with: AudienceAskHolds, gives: AudienceHolding, writes: false }
  /** How many companies lie below these at any depth, which a stop on mailings to them covers as well. */
  "company.beneath": { with: AudienceAskBeneath, gives: AudienceBeneath, writes: false }
  /** Who is on a mailing list now, who of them a mailing may go to, and why it may not go to the others. */
  "audience": { with: AudienceAskAudience, gives: AudienceAudience, writes: false }
  /** Which mailing lists follow a view of people, also one that is closed to whoever asks. */
  "list.follows": { with: Nothing, gives: AudienceFollowing, writes: false }
  /** Puts people on a mailing list that is picked by hand: those that fit a test, or those of another list. Whoever is on it already stays. */
  "list.add": { with: AudienceAddToList, gives: Touched, writes: true }
  /** What each role may see and have done, with everything counted together. */
  "roles": { with: Nothing, gives: ColleaguesRoles, writes: false }
  /** Has a colleague leave: they are signed out for good, somebody else takes over all that was theirs to do, and history keeps their name. */
  "member.leave": { with: ColleaguesLeave, gives: Touched, writes: true }
  /** Where we stand with each customer, from what is known and never from a guess: who wrote last, who works there, what was invoiced and what was noted last. */
  "customers.standing": { with: CustomersStandings, gives: CustomersStanding, writes: false }
  /** Adds a person and, if needed, a company, and links a website submission in the same call. */
  "person.introduce": { with: CustomersIntroduction, gives: Touched, writes: true }
  /** A mail or a design with all that a window needs to write in it. */
  "draft.open": { with: DesignerOpenMail, gives: DesignerOpened, writes: false }
  /** Saves what is written in a mail or a design, unless somebody else has saved it since. */
  "draft.save": { with: DesignerSaveMail, gives: DesignerSavedMail, writes: true }
  /** A mail as whoever gets it sees it, or a design with words that say what goes where. */
  "draft.draw": { with: DesignerDrawMail, gives: DesignerSeen, writes: false }
  /** What a design was before each time that somebody changed it. */
  "design.history": { with: DesignerAskHistory, gives: DesignerVersions, writes: false }
  /** Takes a picture for mail, in parts of a megabyte at most. */
  "picture.add": { with: DesignerAddPicture, gives: DesignerAdded, writes: true }
  /** After making a file with a name, POST one part to this URL within ten minutes. Whoever holds the link can use it, once, so ask separately and keep it private. Then file.done. */
  "file.upload": { with: FilesUpload, gives: FilesLink, writes: false }
  /** After making a file with a name, write text directly. Then call file.done with the size in bytes. */
  "file.put": { with: FilesPut, gives: FilesStored, writes: true }
  /** Read text, spreadsheet rows or a small picture. Otherwise download within ten minutes. Whoever holds the link can use it, once, so keep it private. In code request bytes by part. */
  "file.read": { with: FilesRead, gives: FilesContents, writes: false }
  /** Puts a file whose parts have all been sent on a record, or makes it the record's picture. */
  "file.done": { with: FilesFinish, gives: Nothing, writes: true }
  /** Erases the caller's own unattached uploads, even those still on the way. */
  "file.discard": { with: FilesGone, gives: Nothing, writes: true }
  /** Takes the picture of a person, of yourself or of the company away. */
  "picture.drop": { with: FilesDropPicture, gives: Nothing, writes: true }
  /** Which records have a picture, and which file it is. */
  "pictures": { with: FilesPictures, gives: FilesSeen, writes: false }
  /** What the company is called, which file its logo is, and the pictures of colleagues. */
  "house": { with: Nothing, gives: FilesHouse, writes: false }
  /** How the answer looks that whoever writes through a form gets at once, with these words. It sends nothing. */
  "form.letter": { with: FormsFormLetter, gives: FormsFormLetterLooks, writes: false }
  /** Sends the answer of a form to yourself, with these words, and to nobody else. */
  "form.try": { with: FormsFormLetter, gives: FormsTried, writes: true }
  /** Gives what a visitor sent to a colleague to answer, with a task. */
  "form.assign": { with: FormsAssignForm, gives: Touched, writes: true }
  /** Starts a deal with whoever sent it, once, and marks it done. */
  "form.deal": { with: FormsDealForm, gives: FormsDealMade, writes: true }
  /** Gives the address at Google where you connect your Gmail for a purpose. Only a browser where you are signed in to Scope can come back from there. */
  "gmail.connect": { with: GmailConnect, gives: GmailThere, writes: false }
  /** Asks Google whether your connections still work, and marks those that have run out. */
  "gmail.check": { with: Nothing, gives: null, writes: true }
  /** Ends a connection of yours. Its key is erased at once. Google lists Scope until you remove it there. */
  "gmail.disconnect": { with: GmailDisconnect, gives: GmailFinishing, writes: true }
  /** Adds a contact proposed in the inbox, or declines this address for everyone. */
  "person.answer": { with: InboxAnswerContact, gives: Touched, writes: true }
  /** What waits for you. Use kind thread for conversations assigned to you or contacts true for proposed contacts. Also forms, tasks, overdue deals, applications, somebody who clicked in a mail that you wrote, answers of yours that did not leave, mail that is not sorted any more, and what you left to be done and could not be. What is late comes first, then what is due soonest. */
  "inbox": { with: InboxInbox, gives: InboxContents, writes: false }
  /** Marks something in your inbox as read, sets it aside until a time, dismisses it as it stands now, or takes it back. A conversation is set aside for the team until then or until another letter comes. */
  "inbox.mark": { with: InboxMark, gives: Nothing, writes: true }
  /** Reads all of the bookkeeping in Kleer and brings customers, months, assignments, contacts and won deals up to date with it. As a trial it only writes down what it would change, in a `night`. */
  "kleer.night": { with: KleerNight, gives: null, writes: true }
  /** Says how a letter ended that nobody knew the end of, once somebody has looked. */
  "letter.settle": { with: LettersSettleLetter, gives: Nothing, writes: true }
  /** What it takes to write a mail about a record, or to look for one: the addresses you send from, whom it goes to, what can be answered, and yours that nobody knows the end of. */
  "mail.begin": { with: MailBegin, gives: MailBegun, writes: false }
  /** What a personal letter will say about opens and clicks. */
  "mail.tracking": { with: MailTracking, gives: MailFooter, writes: false }
  /** Shows exactly what would be sent, from your own Gmail with your signature there, and what to think of first. Nothing is sent. */
  "mail.review": { with: MailDraft, gives: MailReview, writes: false }
  /** Sends a mail that was reviewed, once, and keeps it as a note on the records you choose. The note says how it went. */
  "mail.write": { with: MailWrite, gives: MailAbout, writes: true }
  /** Says whether a mail of yours was sent, once you have looked in Gmail for one that nobody knows the end of. */
  "mail.settle": { with: MailSettle, gives: Nothing, writes: true }
  /** Looks in your own Gmail. */
  "mail.search": { with: MailSearchMail, gives: MailHits, writes: false }
  /** Reads a message, a conversation or the source of a mail, and says what it can be kept on. Nothing is kept. */
  "mail.open": { with: MailOpen, gives: MailOpened, writes: false }
  /** Keeps mails as notes on the records you choose, each once in the whole company. */
  "mail.log": { with: MailLog, gives: MailLogged, writes: true }
  /** Whether customer mail can be kept and which conversations you kept. */
  "mail.keeping": { with: MailKeptPage, gives: MailKeeping, writes: false }
  /** Start or stop keeping mail with customers from your own Gmail. */
  "mail.automatic": { with: MailAutomatic, gives: Nothing, writes: true }
  /** Make one conversation private, or withdraw all your own automatic copies. */
  "mail.remove": { with: MailRemoveAuto, gives: MailRemoving, writes: true }
  /** Undo an automatic mail removal while it waits. */
  "mail.restore": { with: MailRemoval, gives: Nothing, writes: true }
  /** Whom you may answer as in the shared inbox. The first is the usual one. */
  "reply.senders": { with: Nothing, gives: MailboxSenders, writes: false }
  /** Answers the latest message in a conversation. Look first with `preview`: what you see is what goes. */
  "reply.write": { with: MailboxWriteReply, gives: MailboxWrittenReply, writes: true }
  /** Says how a reply ended that nobody knew the end of, once somebody has looked for the copy that the shared address gets. */
  "reply.settle": { with: MailboxSettleReply, gives: Nothing, writes: true }
  /** Who would get a mail now and who would not, what the first of them would get, and what stands in the way. */
  "mailing.look": { with: MailingsLookMailing, gives: MailingsLook, writes: false }
  /** What the first who got a mailing got. */
  "mailing.shown": { with: MailingsMailing, gives: MailingsShownMailing, writes: false }
  /** How the main switch for mail to many stands, who turned it last, and how many wait to get one. */
  "mailings.standing": { with: Nothing, gives: MailingsStanding, writes: false }
  /** Sends a mail to everybody that it may go to, now or later, exactly as whoever has it done has seen. */
  "mailing.write": { with: MailingsWriteMailing, gives: MailingsMailing, writes: true }
  /** Sends a mail to yourself or to an address for tests, with nobody's consent. */
  "mailing.test": { with: MailingsTestMailing, gives: MailingsMailing, writes: true }
  /** Has a mailing go at another time, until the first of them have it. */
  "mailing.move": { with: MailingsMoveMailing, gives: Nothing, writes: true }
  /** Stops a mailing. What has gone has gone. */
  "mailing.stop": { with: MailingsMailing, gives: Nothing, writes: true }
  /** Turns mail to many off, on, or on for test addresses alone. */
  "mailings.turn": { with: MailingsTurn, gives: Nothing, writes: true }
  /** Makes one record of several that are the same. A value that the first one lacks comes from the others, in their order, and what can hold several holds all of them. A yes of any is a yes. The caller may choose which record gives a field that they may change. */
  "merge": { with: ManyMerge, gives: Touched, writes: true }
  /** Records of a kind that may be the same: people by name, address, phone or LinkedIn, companies by name or LinkedIn. Companies that belong to each other are different ones. */
  "alike": { with: ManyAlike, gives: ManyPairs, writes: false }
  /** Everything that is kept about a person and that you may see, with what becomes of each if they are erased. */
  "person.all": { with: ManyAllAbout, gives: ManyDossier, writes: false }
  /** Erases a person for good with everything that is only about them. What is about others too, or only names them, goes or stays as you say of each, and what stays forgets what it said before. */
  "person.erase": { with: ManyForget, gives: Touched, writes: true }
  /** Whether proposals are on, with today's limits and use for an owner. */
  "prepared.status": { with: Nothing, gives: PreparedStatus, writes: false }
  /** Prepared summary, morning overview or reply draft with visible sources. */
  "prepared": { with: PreparedAsk, gives: PreparedProposal, writes: false }
  /** Prepares a proposal if the evidence has changed. Read it with prepared. */
  "prepare": { with: PreparedAsk, gives: PreparedState, writes: true }
  /** Mark your morning overview read on every device. */
  "prepared.read": { with: PreparedSeen, gives: PreparedState, writes: true }
  /** Hide this revision as wrong, or take it back with undo. */
  "prepared.wrong": { with: PreparedWrong, gives: PreparedState, writes: true }
  /** Says that something is wrong here, to whoever runs Scope. */
  "wrong.tell": { with: ProductionTells, gives: Nothing, writes: true }
  /** How Scope itself stands: its last backup, and how much there is. */
  "production.look": { with: Nothing, gives: ProductionStanding, writes: false }
  /** The latest changes of stage, or the last one per application for a job. */
  "application.moves": { with: RecruitmentChangesOfStage, gives: RecruitmentMoves, writes: false }
  /** The confidential notes about an application or a person. */
  "sealed.read": { with: RecruitmentReadSealed, gives: RecruitmentNotes, writes: false }
  /** Erases a confidential note for good. */
  "sealed.erase": { with: RecruitmentEraseNote, gives: Nothing, writes: true }
  /** Says that the stages of a case from before are all there, so that it can be erased when its time is over. */
  "case.confirm": { with: RecruitmentThisCase, gives: Nothing, writes: true }
  /** What an applicant wrote on the website. */
  "application.answers": { with: RecruitmentThisCase, gives: RecruitmentAnswers, writes: false }
  /** How many records have a value in each field of a kind, and which views and pages show or go by it. For whoever shapes Scope. */
  "uses": { with: ShapeUses, gives: ShapeUsed, writes: false }
  /** Takes a choice away: from the field, from every record that has it, and from the views and pages that go by it. The records can get another one instead. */
  "choice.drop": { with: ShapeDropChoice, gives: ShapeDropped, writes: true }
  /** How you are signed in, and which agents you have let in. */
  "ways": { with: Nothing, gives: SigninWays, writes: false }
  /** Ends some of your ways in. */
  "ways.end": { with: SigninEndWays, gives: Nothing, writes: true }
  /** What is known of you here, how you want things to look, and what the company is called. */
  "profile": { with: Nothing, gives: SigninProfile, writes: false }
  /** Changes your own name and how you want things to look. */
  "profile.change": { with: SigninProfileChange, gives: Touched, writes: true }
  /** Sends a letter to your new address. It is yours once you have opened the link in it. Only a colleague does this, signed in as themselves: no agent and no key. */
  "email.ask": { with: SigninAskEmail, gives: Nothing, writes: true }
  /** Sends a letter to an address at a domain. The domain is the company's once somebody has opened the link in it. Only a colleague does this, signed in as themselves: no agent and no key. */
  "domain.ask": { with: SigninAskDomain, gives: Nothing, writes: true }
  /** Makes a new secret for an authenticator app. It counts once `second.prove` has seen a code from it. Only a colleague does this, signed in as themselves: no agent and no key. */
  "second.begin": { with: Nothing, gives: SigninNewSecond, writes: false }
  /** Sets up your second factor. Only a colleague does this, signed in as themselves: no agent and no key. */
  "second.prove": { with: SigninProveSecond, gives: Nothing, writes: true }
  /** Takes your second factor away. Only a colleague does this, signed in as themselves: no agent and no key. */
  "second.drop": { with: SigninDropSecond, gives: SigninChecked, writes: true }
  /** Lets a colleague who has lost their phone in once, with a code that you give them. Only its hash is sent here. Only a colleague does this, signed in as themselves: no agent and no key. */
  "second.recover": { with: SigninRecoverSecond, gives: SigninChecked, writes: true }
  /** Preview the last 30 days of customer mail. If retry is true, discard the preview and try again. Otherwise follow next until empty before offering to keep the pages. */
  "mail.month": { with: SortingPast, gives: SortingPastPage, writes: true }
  /** Keep a page of customer mail you looked at, rechecking it first. */
  "mail.import": { with: SortingApproved, gives: SortingBroughtIn, writes: true }
  /** The latest mail in your Gmail that a preview shows, and which of it is sorted already. */
  "sort.list": { with: SortingListing, gives: SortingLatest, writes: false }
  /** Says where some of your mail would go and why, ten at most. Nothing is changed in Gmail. */
  "sort.preview": { with: SortingPreview, gives: SortingPreviewed, writes: false }
  /** Decides once more with other labels, from what a preview has found. With `ask` the model is asked about descriptions that it has not been asked about. */
  "sort.decide": { with: SortingDecideAgain, gives: SortingPreviewed, writes: false }
  /** Has your new mail sorted as it comes, from now on. */
  "sort.on": { with: SortingTurnOn, gives: Nothing, writes: true }
  /** Stops the sorting of new mail. What is sorted stays as it is. */
  "sort.off": { with: Nothing, gives: GmailFinishing, writes: true }
  /** Looks for new mail to sort at once. */
  "sort.now": { with: Nothing, gives: Nothing, writes: true }
  /** Sorts mail that is in your inbox: by hand, or as a preview has shown it. What would leave the inbox is looked at once more first. */
  "sort.mail": { with: SortingSortMail, gives: Nothing, writes: true }
  /** Takes back what sorting did to one mail, or to all and then stops it. What you have changed yourself since then stays. */
  "sort.undo": { with: SortingUndoSorting, gives: Touched, writes: true }
  /** Says what is to be done about a change that nobody knows the end of: undo it, or leave it as it is. */
  "sort.settle": { with: SortingSettleSorted, gives: Nothing, writes: true }
  /** What sorting has done to your mail, uncertain changes first and then the latest. */
  "sort.history": { with: SortingAskHistory, gives: SortingHistory, writes: false }
}

/** The kinds of record you may see, with the fields a company added. */
export interface Kinds {
  /** Kinds */
  kind: {
    /** Permanent name */
    name: string | null
    /** Name */
    words: string | null
    /** Name of one */
    single: string | null
    /** Icon */
    icon: string | null
    /** Description */
    description: string | null
    /** Records open */
    opens: "beside" | "page" | null
    /** Named by */
    label: string | null
    /** Rows belong to */
    readonly mine: string | null
    /** Seen with */
    readonly on: string | null
    /** Whose it is */
    readonly whose: string | null
    /** Why it stays when they are erased */
    readonly stays: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Fields */
  field: {
    /** Kind */
    kind: string | null
    /** Permanent name */
    name: string | null
    /** Name */
    words: string | null
    /** Icon */
    icon: string | null
    /** Description */
    description: string | null
    /** Holds */
    type: string | null
    /** Links to */
    links: string | null
    /** Choices */
    choices: unknown | null
    /** Choices that Scope goes by, and why */
    readonly goes_by: unknown | null
    /** How it is shown */
    shown: unknown | null
    /** Worked out from */
    readonly formula: string | null
    /** Fields it reads */
    readonly reads: string[] | null
    /** No two alike */
    one: boolean | null
    /** Hidden until opened */
    closed: boolean | null
    /** Never empty */
    needed: boolean | null
    /** Never rewritten */
    fixed: boolean | null
    /** Filled in by Scope */
    readonly program: boolean | null
    /** Found by search */
    searched: boolean | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Roles */
  role: {
    /** Permanent name */
    name: string | null
    /** Name */
    words: string | null
    /** Only for Scope */
    readonly program: boolean | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Rights */
  rights: {
    /** Role */
    role: string | null
    /** Kind or operation */
    kind: string | null
    /** May */
    may: ("see" | "make" | "change" | "trash" | "erase" | "do")[] | null
    /** Closed fields it sees */
    opens: string[] | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Colleagues */
  member: {
    /** First name */
    given: string | null
    /** Last name */
    family: string | null
    /** Name */
    readonly name: string | null
    /** E-mail */
    email: string | null
    /** Time zone */
    zone: string | null
    /** Left */
    left_at: string | null
    /** Picture */
    readonly picture: Linked | null
    /** Job title */
    title: string | null
    /** Language */
    language: string | null
    /** Look */
    look: "light" | "dark" | null
    /** Text size */
    size: "smaller" | "large" | "larger" | null
    /** Records open */
    opens: "beside" | "page" | null
    /** A week begins on */
    week: "monday" | "saturday" | "sunday" | null
    /** Dates */
    dates: "day_first" | "month_first" | "year_first" | null
    /** Times */
    times: "24" | "12" | null
    /** Numbers */
    numbers: "comma_dot" | "space_comma" | "dot_comma" | "apostrophe_dot" | null
    /** Places at the side */
    places: string[] | null
    /** Google's number for them */
    google: string | null
    /** Has a second factor */
    readonly second: boolean | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Roles held */
  holds: {
    /** Colleague */
    member: Linked | null
    /** Role */
    role: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Ways in */
  pass: {
    /** Name */
    name: string | null
    /** Hash */
    readonly hash: string | null
    /** Colleague */
    readonly member: Linked | null
    /** Role */
    readonly role: string | null
    /** Ends */
    ends_at: string | null
    /** Last used */
    readonly used_at: string | null
    /** Browser */
    readonly browser: string | null
    /** Came from */
    readonly address: string | null
    /** Why it ended */
    readonly why: "out" | "ended" | "replaced" | "second" | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Settings */
  setting: {
    /** Permanent name */
    name: string | null
    /** What it is */
    words: string | null
    /** Holds */
    readonly type: string | null
    /** Value */
    value: unknown | null
    /** Secret value */
    secret: Secret
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** What it is about */
  about: {
    /** Item */
    item: Linked | null
    /** Is about */
    target: Linked | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Legal holds */
  hold: {
    /** Record */
    held: Linked | null
    /** Why */
    why: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Tasks */
  task: {
    /** Title */
    title: string | null
    /** Body */
    body: string | null
    /** Text as the editor keeps it */
    blocks: string | null
    /** Assignee */
    owner: Linked | null
    /** Due date */
    due: string | null
    /** Status */
    state: "todo" | "doing" | "done" | null
    /** Finished at */
    readonly finished_at: string | null
    /** Relations */
    readonly about: Links | null
    /** HubSpot ID */
    readonly origin: string | null
    /** HubSpot owner */
    readonly origin_owner: string | null
    /** Merged into */
    readonly merged_into: Linked | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Notes */
  note: {
    /** Title somebody wrote */
    heading: string | null
    /** Body */
    body: string | null
    /** Text as the editor keeps it */
    blocks: string | null
    /** Title */
    readonly title: string | null
    /** Activity type */
    sort: "note" | "call" | "meeting" | "email" | null
    /** Occurred at */
    happened: string | null
    /** When */
    readonly at: string | null
    /** Relations */
    readonly about: Links | null
    /** HubSpot ID */
    readonly origin: string | null
    /** HubSpot owner */
    readonly origin_owner: string | null
    /** Said by somebody */
    readonly said: boolean | null
    /** Email from */
    readonly sender: string | null
    /** Email direction */
    readonly direction: "received" | "sent" | "internal" | null
    /** Email message ID */
    readonly message_id: string | null
    /** Email thread */
    readonly thread_id: string | null
    /** Email sent */
    readonly mailed_at: string | null
    /** Send status */
    readonly went: "sending" | "sent" | "unsure" | "not_sent" | null
    /** Fingerprint of a personal mail */
    readonly same_mail: string | null
    /** Why it was not sent */
    readonly went_why: string | null
    /** Kept by itself */
    readonly automatic: boolean | null
    /** Merged into */
    readonly merged_into: Linked | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Mail addresses */
  address: {
    /** Hash of the address */
    readonly key: string | null
    /** Nothing is sent there since */
    readonly stopped_at: string | null
    /** Why nothing is sent there */
    readonly stopped_why: string | null
    /** A colleague has stopped mailings */
    readonly blocked: boolean | null
    /** Last said to mailings */
    readonly newsletters: "no" | "yes" | null
    /** Last said to being measured */
    readonly measuring: "no" | "yes" | null
    /** Last said to being measured in personal mail */
    readonly personal: "no" | "yes" | null
    /** Asked about personal mail, without an answer */
    readonly asked_at: string | null
    /** Has ever said no to mailings */
    readonly ever_no: boolean | null
    /** Declined as a contact */
    readonly not_suggested: boolean | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** What people have said to mail */
  consent: {
    /** Mail address */
    readonly address: Linked | null
    /** About */
    readonly about: "newsletters" | "measuring" | "personal" | null
    /** Said */
    readonly said: "no" | "yes" | null
    /** The words and where they come from */
    readonly source: string | null
    /** Written down by */
    readonly told_by: string | null
    /** Happened */
    readonly happened: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Mailing lists */
  list: {
    /** Name */
    name: string | null
    /** Description */
    description: string | null
    /** Follows a view of people */
    view: Linked | null
    /** Members */
    readonly people: Links | null
    /** Merged into */
    readonly merged_into: Linked | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** On a mailing list */
  listed: {
    /** List */
    list: Linked | null
    /** Person */
    person: Linked | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Companies */
  company: {
    /** Name */
    name: string | null
    /** Domain name */
    domain: string | null
    /** Street */
    street: string | null
    /** Street, second line */
    street2: string | null
    /** Postcode */
    postcode: string | null
    /** City */
    city: string | null
    /** Region */
    region: string | null
    /** Country */
    country: string | null
    /** Address */
    readonly address: string | null
    /** LinkedIn */
    linkedin: string | null
    /** Account owner */
    owner: Linked | null
    /** Type of company */
    sort: "public" | "private" | "telecom" | null
    /** Type of customer */
    customer: "desired" | "current" | "former" | null
    /** Master account */
    parent: Linked | null
    /** Annual revenue */
    revenue: Money | null
    /** Technologies */
    technologies: string[] | null
    /** Areas of interest */
    interests: string[] | null
    /** Ongoing discussions */
    talks: string[] | null
    /** Number of deals */
    readonly deals: number | null
    /** Latest activity */
    readonly latest: string | null
    /** Last in touch */
    readonly last_said: string | null
    /** People */
    readonly people: Links | null
    /** Deals */
    readonly deal_list: Links | null
    /** Account entities */
    readonly below: Links | null
    /** HubSpot owner */
    readonly origin_owner: string | null
    /** Mailings blocked */
    blocked_at: string | null
    /** Mailings: reason */
    blocked_why: string | null
    /** Mailings blocked by */
    readonly blocked_by: Linked | null
    /** Mailings blocked at */
    readonly blocked_at_company: string | null
    /** Logo */
    readonly logo: Linked | null
    /** Web address that the logo was asked from */
    readonly logo_of: string | null
    /** Consultants */
    readonly assignments: Links | null
    /** Invoicing by month */
    readonly months: Links | null
    /** Kleer customer ID */
    kleer_numbers: string[] | null
    /** Type of customer according to Kleer */
    readonly kleer_said: string | null
    /** Invoiced this year */
    readonly invoiced_this_year: Money | null
    /** Invoiced last year */
    readonly invoiced_last_year: Money | null
    /** Last 3 months */
    readonly invoiced_three_months: Money | null
    /** Trend */
    readonly trend: number | null
    /** Latest invoice */
    readonly last_invoice: string | null
    /** Buys */
    readonly buys: string[] | null
    /** Via */
    readonly invoiced_via: string | null
    /** Brokered this year */
    readonly brokered_this_year: Money | null
    /** Brokered last year */
    readonly brokered_last_year: Money | null
    /** Brokered for */
    readonly brokered_for: string | null
    /** Unpaid, with VAT */
    readonly unpaid: Money | null
    /** Unpaid invoices */
    readonly unpaid_count: number | null
    /** Overdue, with VAT */
    readonly overdue: Money | null
    /** Overdue invoices */
    readonly overdue_count: number | null
    /** Overdue since */
    readonly overdue_since: string | null
    /** Pays on average, days */
    readonly pays_after: number | null
    /** Merged into */
    readonly merged_into: Linked | null
    /** Jobs */
    readonly openings: Links | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** People */
  person: {
    /** First name */
    given: string | null
    /** Last name */
    family: string | null
    /** Name */
    readonly name: string | null
    /** E-mail */
    email: string | null
    /** More e-mail addresses */
    more_emails: string[] | null
    /** Phone */
    phone: string | null
    /** More phone numbers */
    more_phones: string[] | null
    /** Job title */
    title: string | null
    /** LinkedIn */
    linkedin: string | null
    /** Company */
    company: Linked | null
    /** Account */
    readonly account: Linked | null
    /** Picked seller */
    picked: Linked | null
    /** Responsible */
    readonly responsible: Linked | null
    /** Type of contact */
    known_as: ("customer" | "recruitment" | "broker")[] | null
    /** Role (classification) */
    buys_as: "it_manager" | "ceo" | "cfo" | "cio" | "purchasing_manager" | "sales_manager" | "consultant" | null
    /** Areas of interest */
    interests: string[] | null
    /** Subcontractor */
    subcontractor: boolean | null
    /** Skills (consultant) */
    skills: string[] | null
    /** Areas of competence (consultant) */
    competences: string[] | null
    /** Latest activity */
    readonly latest: string | null
    /** Last in touch */
    readonly last_said: string | null
    /** Deals */
    readonly deal_list: Links | null
    /** HubSpot owner */
    readonly origin_owner: string | null
    /** Mailings blocked */
    blocked_at: string | null
    /** Mailings: reason */
    blocked_why: string | null
    /** Mailings blocked at */
    readonly blocked_at_company: string | null
    /** Same address on another record with mailings blocked at */
    readonly blocked_for_address: string | null
    /** Declined email tracking */
    not_measured: boolean | null
    /** What the address has said */
    readonly address: Linked | null
    /** Lists */
    readonly lists: Links | null
    /** Picture */
    readonly picture: Linked | null
    /** Last ordered */
    readonly last_ordered: string | null
    /** Merged into */
    readonly merged_into: Linked | null
    /** Applications */
    readonly applications: Links | null
    /** Candidate status */
    candidate: "warm_up" | "not_ready" | "hot_lead" | "disqualified" | null
    /** How did the candidate come in? (recruitment) */
    came_from: string | null
    /** Talent pool consent given */
    pool_consent: string | null
    /** Talent pool consent evidence */
    pool_evidence: string | null
    /** Talent pool consent expires */
    readonly pool_until: string | null
    /** Talent pool */
    readonly pool: "in" | "expired" | "review" | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Deals */
  deal: {
    /** Name */
    name: string | null
    /** Company */
    company: Linked | null
    /** Account */
    readonly account: Linked | null
    /** Contact person */
    contact: Linked | null
    /** Seller */
    owner: Linked | null
    /** Engagement type */
    sort: "consulting" | "recruitment" | "other" | null
    /** Sales stage */
    stage: "qualification" | "meeting" | "proposal" | "negotiation" | "won" | "lost" | null
    /** Amount */
    amount: Money | null
    /** Win probability */
    chance: number | null
    /** Closes */
    closes: string | null
    /** Place */
    place: number | null
    /** Weighted amount (SEK) */
    readonly weighted: number | null
    /** Latest activity */
    readonly latest: string | null
    /** Last in touch */
    readonly last_said: string | null
    /** HubSpot owner */
    readonly origin_owner: string | null
    /** Invoiced since won */
    readonly invoiced_since_won: Money | null
    /** Months since won */
    readonly months_since_won: number | null
    /** Merged into */
    readonly merged_into: Linked | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Dashboards */
  dashboard: {
    /** Title */
    name: string | null
    /** Layout */
    layout: unknown | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Brand */
  brand: {
    /** Name */
    readonly name: string | null
    /** Colours, typefaces and the words in the footer */
    kit: unknown | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Mail designs */
  design: {
    /** Name */
    name: string | null
    /** What it is made of */
    content: unknown | null
    /** Last saved by */
    readonly saved: unknown | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Mails to many */
  draft: {
    /** Name */
    name: string | null
    /** Design */
    design: Linked | null
    /** What it says */
    content: unknown | null
    /** Last saved by */
    readonly saved: unknown | null
    /** Goes to */
    list: Linked | null
    /** Kind of mailing */
    ground: "newsletter" | "business" | null
    /** Status */
    readonly state: "draft" | "scheduled" | "going" | "sent" | "unsure" | "stopped" | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Kept sections */
  section: {
    /** Name */
    name: string | null
    /** What it is made of */
    content: unknown | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Pictures in mail */
  picture: {
    /** Name */
    readonly name: string | null
    /** Hash of its bytes */
    readonly sha: string | null
    /** Type */
    readonly type: string | null
    /** Bytes */
    readonly size: number | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Files */
  file: {
    /** Name */
    name: string | null
    /** Is on */
    readonly on: Linked | null
    /** What it is */
    readonly type: string | null
    /** Size in bytes */
    readonly size: number | null
    /** Is the picture of its record */
    readonly picture: boolean | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Website forms */
  form: {
    /** Name */
    name: string | null
    /** Source form id */
    source: string | null
    /** Kind of form */
    sort: "contact" | "demo" | "download" | "newsletter" | "event" | "application" | "other" | null
    /** Status */
    state: "draft" | "active" | "retired" | null
    /** Follow-up owner */
    owner: Linked | null
    /** Follow-up due (days) */
    days: number | null
    /** Create new people */
    makes_people: boolean | null
    /** Starts a deal at */
    deal_stage: "qualification" | "meeting" | "proposal" | "negotiation" | null
    /** Application stage */
    stage: "application" | "interview" | "second_interview" | "technical_interview" | "reference" | "offer" | "on_hold" | null
    /** Job */
    opening: Linked | null
    /** Newsletter consent field */
    yes_field: string | null
    /** Consent statement */
    yes_words: string | null
    /** Box that is a yes to opens and clicks being counted */
    measured_field: string | null
    /** Words beside the box about opens and clicks */
    measured_words: string | null
    /** Definition source */
    made_in: string | null
    /** Answers at once */
    answers: boolean | null
    /** The answer goes from */
    answer_from: Linked | null
    /** Subject of the answer */
    answer_subject: string | null
    /** Words of the answer */
    answer_text: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Gmail connections */
  connection: {
    /** Whose */
    readonly member: Linked | null
    /** For */
    readonly purpose: "read" | "send" | "sort" | null
    /** Google account */
    readonly account: string | null
    /** May change labels */
    readonly changes: boolean | null
    /** Google client */
    readonly client: string | null
    /** Key */
    readonly key: Secret
    /** Ran out */
    readonly ended_at: string | null
    /** Disconnected */
    readonly over_at: string | null
    /** Sorts new mail */
    readonly sorts: boolean | null
    /** Which requests to sort still stand */
    readonly sort_run: string | null
    /** Tried */
    readonly tried_at: string | null
    /** Failures in a row */
    readonly failures: number | null
    /** Changes put off in a row */
    readonly waited: number | null
    /** Why sorting stopped */
    readonly stopped: "disconnect" | "access" | "unsure" | "forgotten" | "failing" | null
    /** Position in the mailbox */
    readonly place: string | null
    /** Checked */
    readonly checked_at: string | null
    /** Gmail tells of new mail until */
    readonly told_until: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Marks in the inbox */
  mark: {
    /** Whose */
    member: Linked | null
    /** Item */
    what: string | null
    /** Read */
    read_at: string | null
    /** Set aside until */
    until: string | null
    /** Dismissed as */
    dismissed_as: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** What visitors sent */
  submission: {
    /** Signed with */
    readonly key: string | null
    /** Id on the website */
    readonly outside_id: string | null
    /** Form on the website */
    readonly source: string | null
    /** Everything that was sent */
    readonly body: unknown | null
    /** Received */
    readonly received: string | null
    /** Status */
    state: "new" | "open" | "held" | "done" | "spam" | null
    /** Form */
    readonly form: Linked | null
    /** Person */
    person: Linked | null
    /** Task */
    readonly task: Linked | null
    /** Deal */
    readonly deal: Linked | null
    /** Job application */
    readonly application: Linked | null
    /** Said yes to the newsletter */
    readonly agreed: boolean | null
    /** Why it needs review */
    readonly why: string | null
    /** Conversation */
    readonly thread: Linked | null
    /** The answer at once */
    readonly answer: Linked | null
    /** How the answer at once stands */
    readonly answer_state: "waiting" | "sending" | "sent" | "unsure" | "held" | "stopped" | null
    /** Why no answer went at once */
    readonly unanswered: string | null
    /** Sender */
    readonly sender: string | null
    /** E-mail */
    readonly email: string | null
    /** Company */
    readonly company: string | null
    /** Phone */
    readonly phone: string | null
    /** Message */
    readonly message: string | null
    /** Event it is about */
    readonly event: string | null
    /** Page on the website */
    readonly page: string | null
    /** What the visitor said */
    readonly said: unknown | null
    /** Caught in the trap */
    readonly caught: boolean | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Invoicing by month */
  month: {
    /** Period */
    readonly name: string | null
    /** Company */
    readonly company: Linked | null
    /** Month */
    readonly month: string | null
    /** Business area */
    readonly area: string | null
    /** Invoiced */
    readonly amount: Money | null
    /** Last 12 months */
    readonly recent: boolean | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Assignments */
  assignment: {
    /** Consultant */
    readonly name: string | null
    /** Role */
    readonly role: string | null
    /** Business area */
    readonly area: string | null
    /** Company */
    readonly company: Linked | null
    /** Via */
    readonly via: string | null
    /** Since */
    readonly since: string | null
    /** Last invoiced */
    readonly last: string | null
    /** Until */
    until: string | null
    /** Runs on */
    runs_on: boolean | null
    /** Assignment state */
    readonly state: "ongoing" | "may_have_ended" | "ended" | null
    /** Kleer key */
    readonly key: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Nights with Kleer */
  night: {
    /** The day it was */
    readonly day: string | null
    /** Only to see */
    readonly trial: boolean | null
    /** Invoices */
    readonly invoices: number | null
    /** Customers in Kleer */
    readonly customers: number | null
    /** Customers that are a company here */
    readonly paired: number | null
    /** Customers that are no company here, or several */
    readonly unpaired: unknown | null
    /** References on invoices that are nobody here, or several */
    readonly unmatched: number | null
    /** Products that mean nothing here yet */
    readonly unknown: string[] | null
    /** Records that were changed */
    readonly changed: number | null
    /** What it would have changed */
    readonly held: unknown | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Letters */
  letter: {
    /** Subject */
    readonly subject: string | null
    /** To */
    readonly recipient: string | null
    /** Copies to */
    readonly copies: string[] | null
    /** Copy that the others do not see */
    readonly hidden_copy: string | null
    /** From */
    readonly sender: string | null
    /** Name of the sender */
    readonly sender_name: string | null
    /** Answers go to */
    readonly reply_to: string | null
    /** What it says */
    readonly content: Secret
    /** Sent by */
    readonly goes_by: string | null
    /** Handed over */
    readonly handed_at: string | null
    /** Sent */
    readonly sent_at: string | null
    /** What the mail server said */
    readonly said: string | null
    /** Id in the mail server's reports and in answers */
    readonly known_as: string | null
    /** Why it did not leave */
    readonly held: string | null
    /** State */
    readonly state: "waiting" | "sending" | "sent" | "unsure" | "held" | "stopped" | null
    /** Delivered */
    readonly delivered_at: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** What became of letters */
  report: {
    /** What */
    readonly what: "delivered" | "bounced" | "passing" | "unclear" | "complained" | "sent" | "rejected" | "unrendered" | "delayed" | "warning" | "odd" | null
    /** Letter */
    readonly letter: Linked | null
    /** Mail address */
    readonly address: Linked | null
    /** Happened */
    readonly happened: string | null
    /** In their words */
    readonly words: string | null
    /** All that came */
    readonly body: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Saved texts */
  phrase: {
    /** Name */
    name: string | null
    /** Subject */
    subject: string | null
    /** Text */
    text: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Shared mailboxes */
  mailbox: {
    /** Name */
    name: string | null
    /** Address that customers write to */
    address: string | null
    /** Address that it forwards to */
    forwards_to: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Conversations */
  thread: {
    /** Shared mailbox */
    readonly mailbox: Linked | null
    /** Subject */
    readonly subject: string | null
    /** Is about */
    readonly about: Links | null
    /** Assignee */
    owner: Linked | null
    /** Set aside until */
    until: string | null
    /** Marked done */
    done_at: string | null
    /** Latest message */
    readonly latest: string | null
    /** State */
    readonly state: "needs_reply" | "replied" | "sending" | "unsure" | "done" | null
    /** With */
    readonly who: string | null
    /** Their address */
    readonly address: string | null
    /** Person */
    readonly person: Linked | null
    /** The latest words */
    readonly words: string | null
    /** Everything in it */
    readonly talk: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Messages */
  message: {
    /** Conversation */
    readonly thread: Linked | null
    /** Subject */
    readonly subject: string | null
    /** Message id */
    readonly message_id: string | null
    /** Ids of the messages before it */
    readonly refers: string[] | null
    /** Direction */
    readonly direction: "received" | "sent" | null
    /** Time */
    readonly at: string | null
    /** From */
    readonly sender: string | null
    /** Name of the sender */
    readonly sender_name: string | null
    /** A reply goes to */
    readonly answer_to: string | null
    /** Name of whom a reply goes to */
    readonly answer_name: string | null
    /** Who else got it */
    readonly others: unknown | null
    /** Text */
    readonly body: string | null
    /** What it quotes */
    readonly quoted: string | null
    /** Files that are not here */
    readonly left_out: string[] | null
    /** Sent by a program */
    readonly machine: boolean | null
    /** Automatic answer */
    readonly automatic: boolean | null
    /** The reply that this is */
    readonly reply: Linked | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Replies */
  reply: {
    /** Conversation */
    readonly thread: Linked | null
    /** The message it answers */
    readonly answers: Linked | null
    /** Text */
    readonly body: string | null
    /** Letter */
    readonly letter: Linked | null
    /** To */
    readonly recipient: string | null
    /** Copies to */
    readonly copies: string[] | null
    /** From */
    readonly sender: string | null
    /** Name of the sender */
    readonly sender_name: string | null
    /** State */
    readonly state: "waiting" | "sending" | "sent" | "unsure" | "held" | "stopped" | null
    /** Handed over */
    readonly handed_at: string | null
    /** Why it did not leave */
    readonly held: string | null
    /** The latest message when it was written */
    readonly after: string | null
    /** Sent by Scope at once */
    readonly automatic: boolean | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Mailings */
  mailing: {
    /** Name */
    readonly name: string | null
    /** Mail */
    readonly draft: Linked | null
    /** Subject */
    readonly subject: string | null
    /** Kind of mailing */
    readonly ground: "newsletter" | "business" | null
    /** Only a test */
    readonly test: boolean | null
    /** Only to ourselves */
    readonly ours: boolean | null
    /** From address */
    readonly sender: string | null
    /** Name of the sender */
    readonly sender_name: string | null
    /** List */
    readonly list: Linked | null
    /** Name of the list then */
    readonly list_name: string | null
    /** People it was for */
    readonly people: number | null
    /** Goes at */
    readonly goes_at: string | null
    /** Stopped */
    readonly stopped_at: string | null
    /** Stopped by */
    readonly stopped_by: Linked | null
    /** What it says */
    readonly content: unknown | null
    /** Status */
    readonly state: "scheduled" | "going" | "sent" | "unsure" | "stopped" | "never" | null
    /** Sent */
    readonly gone: number | null
    /** Known how many got it */
    readonly counted: boolean | null
    /** On their way */
    readonly leaving: number | null
    /** May have gone */
    readonly unsure: number | null
    /** Still waiting */
    readonly waiting: number | null
    /** Did not go */
    readonly unsent: number | null
    /** Delivered */
    readonly delivered: number | null
    /** Bounced */
    readonly bounced: number | null
    /** Complaints */
    readonly complained: number | null
    /** Said no afterwards */
    readonly left: number | null
    /** Measured */
    readonly measured: number | null
    /** Unique opens */
    readonly opened: number | null
    /** Unique clicks */
    readonly clicked: number | null
    /** What they clicked on */
    readonly links: unknown | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Copies of mailings */
  mailed: {
    /** Mailing */
    readonly mailing: Linked | null
    /** Person */
    readonly person: Linked | null
    /** Mail address */
    readonly address: Linked | null
    /** What stands in the fields */
    readonly values: unknown | null
    /** Letter */
    readonly letter: Linked | null
    /** Why it did not go */
    readonly held: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Pairs that are not the same */
  unlike: {
    /** One of them */
    one: Linked | null
    /** The other */
    other: Linked | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Measured mail */
  measured: {
    /** Mail */
    readonly note: Linked | null
    /** Copy of a mailing */
    readonly mailed: Linked | null
    /** Mail address */
    readonly address: Linked | null
    /** Perhaps opened */
    readonly opened_at: string | null
    /** Clicked on */
    readonly clicks: unknown | null
    /** Clicked */
    readonly clicked_at: string | null
    /** A program followed its links */
    readonly scanned_at: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Menu */
  entry: {
    /** Name */
    name: string | null
    /** Icon */
    icon: string | null
    /** Colour */
    color: string | null
    /** Leads to the kind */
    kind: string | null
    /** Leads to */
    target: Linked | null
    /** Leads to the address */
    address: string | null
    /** Kind of entry */
    readonly sort: string | null
    /** In the folder */
    folder: Linked | null
    /** Place */
    place: number | null
    /** Only for */
    member: Linked | null
    /** Takes away */
    takes_away: string[] | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** News */
  news: {
    /** Day */
    day: string | null
    /** Title */
    title: string | null
    /** Text */
    body: string | null
    /** Address in Scope */
    link: string | null
    /** Words on the link */
    link_words: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Pages */
  page: {
    /** Name */
    name: string | null
    /** Kind of page */
    sort: "record" | "form" | "own" | null
    /** Kind */
    kind: string | null
    /** Layout. Keep other tabs and blocks. Example for a record page {"tabs":[{"id":"home","title":"Home","blocks":[{"id":"details","type":"fields","rest":"shown","groups":[{"fields":["name","phone"]}]}]}]} */
    layout: unknown | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Planned pauses */
  pause: {
    /** Begins */
    starts_at: string | null
    /** Ends */
    ends_at: string | null
    /** Read more at */
    link: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** What is wrong */
  wrong: {
    /** Where */
    page: string | null
    /** Last buttons pressed */
    presses: string | null
    /** Where the page stopped */
    stopped: string | null
    /** Version */
    version: string | null
    /** Browser */
    browser: string | null
    /** Calls that came to nothing right before */
    lost: unknown | null
    /** What they say is wrong */
    words: string | null
    /** Somebody has looked */
    looked_at: string | null
    /** What was fixed */
    answer: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Jobs */
  opening: {
    /** Name */
    name: string | null
    /** Company */
    company: Linked | null
    /** Owner */
    owner: Linked | null
    /** Status */
    state: "draft" | "open" | "closed" | null
    /** Applications */
    readonly applications: Links | null
    /** Place */
    place: number | null
    /** Website forms */
    readonly forms: Links | null
    /** Merged into */
    readonly merged_into: Linked | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Applications */
  application: {
    /** Name */
    name: string | null
    /** Person */
    person: Linked | null
    /** Job */
    opening: Linked | null
    /** Stage */
    stage: "application" | "interview" | "second_interview" | "technical_interview" | "reference" | "offer" | "on_hold" | "hired" | "lost" | null
    /** Place */
    place: number | null
    /** Owner */
    owner: Linked | null
    /** Next review */
    review: string | null
    /** Follow-up task */
    readonly review_task: Linked | null
    /** Why not? */
    why_not: "not_a_fit" | "not_now" | "declined" | null
    /** Case closed on (from source) */
    closed_on: string | null
    /** Stage history confirmed */
    readonly confirmed_at: string | null
    /** HubSpot owner */
    readonly origin_owner: string | null
    /** Case closed */
    readonly closed_at: string | null
    /** Evidence kept until */
    readonly kept_until: string | null
    /** Retention */
    readonly keeping: "open" | "held" | "unset" | "kept" | "check" | "over" | null
    /** Merged into */
    readonly merged_into: Linked | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Confidential notes */
  sealed: {
    /** Application or person */
    about: Linked | null
    /** Text */
    text: Secret
    /** First written */
    written: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Second factors */
  second: {
    /** Colleague */
    readonly member: Linked | null
    /** What their phone knows */
    readonly secret: Secret
    /** Codes given */
    readonly codes: unknown | null
    /** Hash of a code for whoever has lost their phone */
    readonly recovery: unknown | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Invitations */
  invitation: {
    /** E-mail */
    email: string | null
    /** Role */
    role: string | null
    /** Ends */
    ends_at: string | null
    /** Who came */
    readonly came: Linked | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Domains of the company */
  domain: {
    /** Domain */
    name: string | null
    /** Proven */
    readonly proven_at: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Labels in Gmail */
  label: {
    /** Whose */
    member: Linked | null
    /** Permanent name */
    key: string | null
    /** Name */
    name: string | null
    /** In use */
    on: boolean | null
    /** Mail with it may leave the inbox */
    leaves: boolean | null
    /** Exact rules. From and To (including Cc) match a whole address, domain and subdomains, or the whole part before @. Subject matches part of the text. */
    rules: unknown | null
    /** What belongs there */
    asks: string | null
    /** Id in Gmail */
    readonly gmail: string | null
    /** Name in Gmail */
    readonly called: string | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Sorted mail */
  sorted: {
    /** Whose */
    readonly member: Linked | null
    /** Message in Gmail */
    readonly message: string | null
    /** Conversation in Gmail */
    readonly thread: string | null
    /** From */
    readonly sender: Secret
    /** Subject */
    readonly subject: Secret
    /** Labels */
    readonly keys: string[] | null
    /** Labels as they were called */
    readonly names: string[] | null
    /** Whoever asked saw where it would go */
    readonly shown: boolean | null
    /** To leave the inbox */
    readonly leaves: boolean | null
    /** Change sent to Gmail */
    readonly pending: "apply" | "undo" | "reverse" | null
    /** Labels that were put on it */
    readonly added: string[] | null
    /** Left the inbox */
    readonly left: boolean | null
    /** Why it stayed */
    readonly held: string | null
    /** Why it got them */
    readonly why: unknown | null
    /** The sender in the CRM */
    readonly known: string | null
    /** Came by */
    readonly source: "incoming" | "inbox" | "correction" | null
    /** State */
    readonly state: "meant" | "going" | "done" | "unsure" | "undoing" | "undone" | "kept" | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
  /** Views */
  view: {
    /** Name */
    name: string | null
    /** Icon */
    icon: string | null
    /** Shown as */
    looks: "table" | "board" | "calendar" | "list" | null
    /** What it asks for. As in find, e.g. {"kind":"deal","where":{"field":"owner","is":"me"},"order":["-amount"]}. Set kind here. */
    ask: unknown | null
    /** Kind */
    readonly kind: string | null
    /** Columns. In order, e.g. [{"field":"amount","width":120,"total":"sum"}]. */
    columns: unknown | null
    /** Groups */
    groups: unknown | null
    /** Place */
    place: number | null
    /** Only for */
    owner: Linked | null
    /** Id */
    readonly id: Id
    /** Creation date */
    readonly made_at: string | null
    /** Created by */
    readonly made_by: Linked | null
    /** Created through */
    readonly made_via: string | null
    /** Last update */
    readonly changed_at: string | null
    /** Updated by */
    readonly changed_by: Linked | null
    /** Updated through */
    readonly changed_via: string | null
    /** In the trash since */
    readonly trashed_at: string | null
  }
}

export type Row<K extends keyof Kinds, F extends keyof Kinds[K]> = Pick<Kinds[K], F | ("id" & keyof Kinds[K])>
/** What a row has besides when a text was looked for with `words`: in which fields it stood, with some words around it. */
export interface Matched { matched?: { field: string; quote: string }[] }
type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
/** The fields that can be written: those that are not `readonly`. */
export type Written<K extends keyof Kinds> = { [F in keyof Kinds[K]]: Same<Pick<Kinds[K], F>, { -readonly [G in F]: Kinds[K][G] }> extends true ? F : never }[keyof Kinds[K]]
export type Values<K extends keyof Kinds> = { [F in Written<K>]?: unknown extends Kinds[K][F] ? Kinds[K][F] : [Kinds[K][F]] extends [Secret] ? string | null : Linked extends Kinds[K][F] ? Id | null : Kinds[K][F] }
export interface How { id?: Id; part_of?: Id; through?: string; preview?: boolean; expect?: string | null; until?: string }

export class Refused extends Error {
  /** How an English sentence is said to whoever reads. A screen in another language sets it once, and then every `message` is in that one. */
  static says = (english: string) => english
  /** `isAway` when no answer came: then nobody knows whether it was done, and the same call can be sent again. */
  constructor(readonly refusal: Refusal, readonly isAway = false) { super(Refused.says(refusal.sentence)) }
}
/** The last calls that came to nothing, for whoever says that something is wrong. The server's log has each of them under its id. */
export const lost: { at: string; call: Id; does: string; code: string }[] = []

/** Whether the page is going away. What is sent then has to outlive it, which a browser lets no more than 64 KB do. */
let leaves = false
globalThis.addEventListener?.("pagehide", () => { leaves = true }, true)
globalThis.addEventListener?.("pageshow", () => { leaves = false }, true)

/** A browser sends its cookie along and can send nothing else. Whoever comes with a key is no browser. */
const lineTo = (address: string, key?: string): WebSocket => {
  const to = new URL(address, globalThis.location?.href).href.replace(/^http/, "ws")
  return key ? new (WebSocket as unknown as new (to: string, how: object) => WebSocket)(to, { headers: { authorization: "Bearer " + key } }) : new WebSocket(to)
}

export function connect(base = "", key?: string) {
  const headers: Record<string, string> = { "content-type": "application/json", ...(key ? { authorization: "Bearer " + key } : {}) }
  /** Several steps as one: all of them happen or none. An answer that was lost on the way is asked for again, which is safe since the id stays the same. */
  async function call(steps: Step[], how: How = {}): Promise<Omit<Answer, "answers"> & { answers: any[] }> {
    const id = how.id ?? crypto.randomUUID()
    const body = JSON.stringify({ ...how, id, steps })
    const looks = steps.every((step) => LOOKS.has(step.do))
    if (!looks) known.clear()
    const send = () => fetch(base + "/do", { method: "POST", headers, body, keepalive: leaves && body.length < 30_000 })
    let began = Date.now(), response = await send().catch(() => undefined)
    for (const wait of [300, 1500]) {
      // What the server gave up after seconds, such as too much at once, takes as long the next time, and all who save wait for it.
      if (response && (response.status < 500 || Date.now() - began >= 2_000)) break
      await new Promise((next) => setTimeout(next, wait))
      began = Date.now()
      response = await send().catch(() => response)
    }
    if (!looks) { known.clear(); for (const one of open) one.hurry() }
    // An answer that broke off on its way is none.
    const said = await response?.json().catch(() => undefined)
    if (response?.ok && said !== undefined) return said
    const away: Refusal = { code: "busy", sentence: "Scope cannot be reached. Try again." }
    const refusal: Refusal = said ?? away
    lost.splice(0, lost.length - 4)
    lost.push({ at: new Date().toISOString(), call: id, does: steps.map((step) => step.do).join(" "), code: refusal.code })
    // Whoever only presses something would else be told so there, on a page that goes on as if they were in.
    if (!looks && refusal.code === "signed-out") tell(["*"])
    // What stands before the server may say no in words of its own, such as to more than it takes. That is an answer all the same.
    throw new Refused(refusal, refusal === away && !(response && response.status >= 400 && response.status < 500))
  }
  // Answers that are as true as what stands open, by what was asked. Two parts of a page that ask the same get one answer, and a page that somebody
  // comes back to is there at once. One is forgotten when a kind that it rests on is heard of, and all are when something is done from here.
  const known = new Map<string, { rests: string[]; text: Promise<string>; again?: boolean }>()
  // What a page wants to know in one breath, such as when it opens, goes as one call: a server that sleeps is woken once, and asks once who it is.
  type Wanted = { step: Step; said: (one: any) => void; sorry: (e: unknown) => void }
  let breath: Wanted[] | undefined
  const together = async (all: Wanted[]): Promise<unknown> => {
    try {
      const { answers, ...rest } = await call(all.map((one) => one.step))
      return all.forEach((one, i) => one.said({ answer: answers[i], ...rest }))
    } catch (e) {
      if (all.length === 1) return all[0]!.sorry(e)
      // One that is refused takes the others with it, so each is asked alone and hears its own.
      if (e instanceof Refused && e.refusal.code !== "busy" && e.refusal.code !== "signed-out") return Promise.all(all.map((one) => together([one])))
      for (const one of all) one.sorry(e)
    }
  }
  async function act<N extends keyof Operations>(name: N, input: Operations[N]["with"], how?: How) {
    type Acted = Omit<Answer, "answers"> & { answer: Operations[N]["gives"] }
    const go = async (): Promise<Acted> => { const { answers, ...rest } = await call([{ do: name, with: input }], how); return { answer: answers[0], ...rest } }
    if (how || !LOOKS.has(name)) return go()
    const looked = () => new Promise<Acted>((said, sorry) => {
      if (!breath) queueMicrotask(() => { const all = breath!; breath = undefined; void together(all) })
      ;(breath ??= []).push({ step: { do: name, with: input }, said, sorry })
    })
    const asks = JSON.stringify([name, input]), was = known.get(asks)
    if (was) {
      was.again = true
      known.delete(asks)
      known.set(asks, was)
      return JSON.parse(await was.text) as Acted
    }
    const one = { rests: ["*"], text: looked().then((got) => JSON.stringify(got)) }
    const forget = () => { if (known.get(asks) === one) known.delete(asks) }
    known.set(asks, one)
    if (known.size > 100) known.delete(known.keys().next().value!)
    try {
      const got = JSON.parse(await one.text) as Acted
      const { rests } = got.answer as { rests?: string[] }
      if (rests && hearing) one.rests = rests
      else forget()
      return got
    } catch (e) { forget(); throw e }
  }
  async function find<K extends keyof Kinds, const F extends keyof Kinds[K] & string>(kind: K, ask: Omit<Find, "kind" | "fields"> & { fields: F[] }) {
    const { answer } = await act("find", { kind, ...ask })
    return { rows: answer.rows as (Row<K, F> & Matched)[], rests: answer.rests }
  }
  const change = (changes: Change[], how?: How) => act("change", { changes }, how)

  // How often a question is asked again that has news all the time, in milliseconds.
  const TURN = 3_000
  // One line for the page. It says which kinds were touched, and every open question that rests on one is asked again.
  const open = new Set<{ rests: string[]; ask: () => void; hurry: () => void; missed: boolean }>()
  const tell = (kinds: string[]) => {
    const old = (one: { rests: string[] }) => kinds.includes("*") || one.rests.includes("*") || one.rests.some((kind) => kinds.includes(kind))
    for (const [asks, one] of known) if (old(one)) known.delete(asks)
    for (const one of open) if (old(one)) one.ask()
  }
  // Nobody sees a page that lies behind others. It asks nothing for as long, and what it has missed when somebody comes back to it.
  const hidden = () => globalThis.document?.visibilityState === "hidden"
  globalThis.document?.addEventListener("visibilitychange", () => { if (!hidden()) for (const one of open) if (one.missed) { one.missed = false; one.ask() } })
  // Some answers are others when a moment comes, though nobody has done anything, as when what was set aside until nine is back. `clock:` and the moment says which
  // one, and `clock` alone is each minute.
  const clocks = new Map<string, ReturnType<typeof setTimeout>>()
  const timed = (rests: string[]) => {
    for (const rest of rests) if (rest.startsWith("clock") && !clocks.has(rest)) {
      const ms = rest === "clock" ? 60_000 : Date.parse(rest.slice(6)) - Date.now()
      clocks.set(rest, setTimeout(() => { clocks.delete(rest); tell([rest]) }, Math.min(Math.max(ms, 1_000), 2_000_000_000)))
    }
  }
  let hearing = false
  async function hear() {
    if (hearing) return
    hearing = true
    // Until when all that is open is known to be true. The server says first what was touched since.
    let heard = Date.now(), day = new Date().toDateString()
    while (open.size) {
      const line = lineTo(base + "/live?ago=" + Math.max(0, Date.now() - heard), key)
      const isIn = await new Promise<boolean>((said) => {
        let isIn = false, asked = false
        // Neither side notices when a line is cut, or when a computer has slept. So the page says something now and then, and leaves a line
        // that has not said anything since the last time. What answers it costs a server that sleeps nothing.
        const looks = setInterval(() => {
          if (asked || !open.size) return line.close()
          asked = isIn
          if (isIn) line.send("ping")
        }, 20_000)
        line.onopen = () => { isIn = true }
        line.onmessage = ({ data }) => {
          asked = false
          const today = new Date().toDateString()
          // What is late or due today has changed, and nobody did it. A computer that slept over night hears so on a new line.
          if (day !== today) tell(["*"])
          day = today
          heard = Date.now()
          // Who may listen has changed, so everybody asks again to be let in.
          if (data === "bye") { line.close(); clearInterval(looks); said(isIn) } else if (data && data !== "pong") tell(data.split(" "))
        }
        line.onclose = () => { clearInterval(looks); said(isIn) }
      })
      // Whoever has been signed out is told so by the answers to what they have open.
      if (!isIn) tell(["*"])
      if (open.size) await new Promise((next) => setTimeout(next, isIn ? 500 : 5_000))
    }
    hearing = false
    known.clear()
  }
  /** Asks, shows, and asks again when somebody changes what the answer rests on. Call what it gives back to stop. */
  function watch<T extends { rests: string[] }>(ask: () => Promise<T>, show: (answer: T) => void, sorry: (e: unknown) => void = () => {}) {
    // `paid` is until when it has asked ahead of its turn.
    let busy = false, again = false, last = "", paid = 0, wake = () => {}
    // Whoever does something sees at once what came of it.
    const entry = { rests: ["*"], missed: false, hurry: () => { paid = 0; wake() }, ask: async () => {
      if (busy) { again = true; return }
      busy = true
      do {
        // What a colleague does shows at once. While a mailing goes out there is news for every letter, and everybody's pages would ask as often.
        const early = paid - Date.now() - 3 * TURN
        if (early > 0) await new Promise<void>((next) => { wake = next; setTimeout(next, early) })
        if (!open.has(entry)) break
        again = false
        if (last && hidden()) { entry.missed = true; break }
        paid = Math.max(paid, Date.now()) + TURN
        try {
          const answer = await ask()
          entry.rests = answer.rests
          timed(answer.rests)
          // The next day the same answer looks another way: what was due is late, and today is yesterday.
          const text = new Date().toDateString() + JSON.stringify(answer)
          if (open.has(entry) && text !== last) { last = text; show(answer) }
        } catch (e) {
          sorry(e)
          // The next answer is shown also when it is the same, or what was just said would go on standing there.
          last = ""
          // What is shown may be old by now, and no other change may come to tell of it.
          if (!(e instanceof Refused) || e.refusal.code === "busy") setTimeout(() => open.has(entry) && void entry.ask(), 5_000)
        }
      } while (again)
      busy = false
    } }
    open.add(entry)
    void entry.ask()
    void hear()
    return () => {
      open.delete(entry)
      if (open.size) return
      for (const one of clocks.values()) clearTimeout(one)
      clocks.clear()
    }
  }
  return {
    call, act, find, change, watch,
    /** What has been asked that is still true. Of what was asked `ahead` it is only what somebody has asked for since. */
    asked: (ahead: Parameters<typeof act>[] = []) => {
      const first = new Set(ahead.map((one) => JSON.stringify(one)))
      return [...known].filter(([asks, { again }]) => again || !first.has(asks)).map(([asks]) => JSON.parse(asks) as Parameters<typeof act>)
    },
    /** With the same `id` once more it is the same record, so it can be sent again when nobody knows whether it came. */
    make: <K extends keyof Kinds & string>(kind: K, set: Values<K>, id: Id = crypto.randomUUID(), how?: How) => change([{ kind, id, make: true, set }], { id, ...how }),
    /** `from` holds the values you saw. The change is refused if somebody has changed one of them. */
    set: <K extends keyof Kinds & string>(kind: K, id: Id, set: Values<K>, from?: Values<K>, how?: How) => change([{ kind, id, set, from }], how),
  }
}
