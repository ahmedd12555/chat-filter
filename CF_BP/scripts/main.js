import { world, system } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";

/* ============ constants ============ */

const CF_VERSION = "3.5.0";
const ITEM_ID = "cf:panel";
const COMPONENT_ID = "cf:open_panel";

const K_WORDS = "cf_words";
const K_ADMINS = "cf_admins";
const K_LOG = "cf_log";
const K_REVOKE = "cf_revoke";
const K_GRANT = "cf_grant";
const K_OWNERGRANT = "cf_ownergrant";
const K_SET = "cf_settings";
const K_PLAYERS = "cf_players";
const K_WHITE = "cf_white";
const K_STATS = "cf_stats";
const K_OWNERS = "cf_owners";
const HIST_MAX = 12;
const K_BLOCKLOG = "cf_blocklog";
const BLOG_MAX = 30;

const LOG_MAX = 100;
const LOG_PAGE = 20;
const OPEN_GUARD_MS = 800;
const MAX_MUTE_MIN = 43200;
const LIST_PAGE = 20;

const BOLD = "\u00a7l";
const GREEN = "\u00a72" + BOLD;
const RED = "\u00a74" + BOLD;
const STRIKE = BOLD + "\u00a7m";
const PLAIN = BOLD;
const GRAY = "\u00a77";
const WHITE = "\u00a7f";
const BLACK = "\u00a70" + BOLD;

const SND = {
  owner: "block.enchanting_table.use",
  admin: "random.levelup",
  warn: "random.glass",
  mute: "mob.goat.ambient",
  ok: "random.orb",
  fail: "random.break"
};

const ICON = {
  admin: "textures/ui/cf_admin",
  words: "textures/ui/cf_words",
  mute: "textures/ui/cf_mute",
  white: "textures/ui/cf_white",
  info: "textures/ui/cf_info",
  settings: "textures/ui/cf_settings",
  log: "textures/ui/cf_log",
  help: "textures/ui/cf_help",
  pencil: "textures/ui/cf_pencil",
  plus: "textures/ui/cf_plus",
  trash: "textures/ui/cf_trash",
  back: "textures/ui/cf_back",
  next: "textures/ui/cf_next",
  confirm: "textures/ui/cf_confirm",
  cancel: "textures/ui/cf_cancel",
  lock: "textures/ui/cf_lock",
  unlock: "textures/ui/cf_unlock",
  clock: "textures/ui/cf_clock",
  bell: "textures/ui/cf_bell",
  speaker: "textures/ui/cf_speaker",
  globe: "textures/ui/cf_globe",
  text: "textures/ui/cf_text",
  shield: "textures/ui/cf_shield",
  power: "textures/ui/cf_power",
  refresh: "textures/ui/cf_refresh",
  search: "textures/ui/cf_search",
  powerOff: "textures/ui/cf_power_off",
  speakerOff: "textures/ui/cf_speaker_off",
  bellOff: "textures/ui/cf_bell_off",
  whiteOff: "textures/ui/cf_white_off",
  shieldOff: "textures/ui/cf_shield_off",
  listEdit: "textures/ui/cf_list_edit",
  checkAll: "textures/ui/cf_select",
  play: "textures/ui/cf_play",
  crown: "textures/ui/cf_crown",
  bellReset: "textures/ui/cf_bell_reset"
};

const PERMS = [
  { key: "mute", g: "chat", en: "mute member", ar: "كتم عضو" },
  { key: "unmute", g: "chat", en: "unmute member", ar: "فك الكتم" },
  { key: "add", g: "chat", en: "add word", ar: "إضافة كلمة" },
  { key: "remove", g: "chat", en: "remove word", ar: "حذف كلمة" },
  { key: "clear", g: "chat", en: "clear list", ar: "تفريغ القائمة" },
  { key: "wipe", g: "chat", en: "wipe player data", ar: "مسح بيانات لاعب" },
  { key: "clearwarn", g: "chat", en: "clear warnings", ar: "تصفير التحذيرات" },
  { key: "wordwarn", g: "chat", en: "per word warning count", ar: "عدد التحذيرات لكل كلمة" },
  { key: "wl", g: "chat", en: "white list", ar: "القائمة البيضاء" },
  { key: "sfilter", g: "set", en: "filter on/off", ar: "الفلتر تشغيل/إيقاف" },
  { key: "swarn", g: "set", en: "warnings before mute", ar: "التحذيرات قبل الكتم" },
  { key: "sdur", g: "set", en: "mute duration", ar: "مدة الكتم" },
  { key: "sexempt", g: "set", en: "exempt owners and admins", ar: "استثناء الأونر والأدمنز" },
  { key: "swarntext", g: "set", en: "warning text", ar: "نص التحذير" },
  { key: "smutetext", g: "set", en: "mute text", ar: "نص الكتم" }
];

const DEF_PERMS = {
  mute: true, unmute: true, add: false, remove: false, clear: false, wipe: false, clearwarn: false, wordwarn: false, wl: false,
  sfilter: false, swarn: false, sdur: false, sexempt: false, swarntext: false, smutetext: false
};

const DEF_COLORS = {
  add: "\u00a72",
  back: "\u00a74",
  danger: "\u00a7c",
  on: "\u00a72",
  off: "\u00a74",
  time: "\u00a71",
  num: "\u00a76"
};

const PALETTE = [
  { c: "\u00a70", en: "black", ar: "أسود" },
  { c: "\u00a71", en: "dark blue", ar: "أزرق غامق" },
  { c: "\u00a72", en: "dark green", ar: "أخضر غامق" },
  { c: "\u00a73", en: "dark aqua", ar: "تركواز غامق" },
  { c: "\u00a74", en: "dark red", ar: "أحمر غامق" },
  { c: "\u00a75", en: "dark purple", ar: "بنفسجي غامق" },
  { c: "\u00a76", en: "gold", ar: "دهبي" },
  { c: "\u00a77", en: "gray", ar: "رمادي" },
  { c: "\u00a78", en: "dark gray", ar: "رمادي غامق" },
  { c: "\u00a79", en: "blue", ar: "أزرق" },
  { c: "\u00a7a", en: "green", ar: "أخضر" },
  { c: "\u00a7b", en: "aqua", ar: "تركواز" },
  { c: "\u00a7c", en: "red", ar: "أحمر" },
  { c: "\u00a7d", en: "light purple", ar: "بنفسجي فاتح" },
  { c: "\u00a7e", en: "yellow", ar: "أصفر" },
  { c: "\u00a7f", en: "white", ar: "أبيض" }
];

const DEF_SET = {
  lang: "en",
  filter: true,
  warnLimit: 3,
  cleanDays: 30,
  muteMin: 60,
  resetMin: 10080,
  exempt: true,
  notify: false,
  warnEn: "\u00a7c\u00a7l[Chat Filter] \u00a7eWarning {n} of {limit}. Your message contains a blocked word: ({word}). Warnings left before a mute: {left}.",
  warnAr: "\u00a7c\u00a7l[Chat Filter] \u00a7e\u062a\u062d\u0630\u064a\u0631 {n} \u0645\u0646 {limit}. \u0631\u0633\u0627\u0644\u062a\u0643 \u062a\u062d\u062a\u0648\u064a \u0639\u0644\u0649 \u0643\u0644\u0645\u0629 \u0645\u0645\u0646\u0648\u0639\u0629: ({word}). \u0627\u0644\u062a\u062d\u0630\u064a\u0631\u0627\u062a \u0627\u0644\u0645\u062a\u0628\u0642\u064a\u0629 \u0642\u0628\u0644 \u0627\u0644\u0643\u062a\u0645: {left}.",
  muteEn: "\u00a7c\u00a7l[Chat Filter] \u00a7cYou were muted for {m}.",
  muteAr: "\u00a7c\u00a7l[Chat Filter] \u00a7c\u0627\u062a\u0643\u062a\u0645\u062a {m}."
};

const DEF_WORDS = [];

/* ============ text ============ */

const S = {
  panelTitle: ["Chat Filter", "فلتر الشات"],
  roleLbl: ["Role", "الرتبة"],
  wordsLbl: ["Words", "الكلمات"],
  bAdmin: ["Admin List", "قائمة الأدمنز"],
  bWords: ["Words", "الكلمات"],
  bMutes: ["Mute List", "قائمة المكتومين"],
  bInfo: ["Info Players", "بيانات اللاعبين"],
  bSettings: ["Settings", "الإعدادات"],
  bLog: ["Log", "السجل"],
  bHelp: ["Help", "مساعدة"],
  bBack: ["Back", "رجوع"],
  bAddAdmin: ["+ Add Admin", "+ إضافة أدمن"],
  bAddWord: ["+ Add word", "+ إضافة كلمة"],
  bClearAll: ["Clear all", "تفريغ الكل"],
  bAdd: ["Add", "إضافة"],
  bSave: ["Save", "حفظ"],
  bSubmit: ["Submit", "تنفيذ"],
  bRemoveWord: ["Remove word", "حذف الكلمة"],
  bRemoveAdmin: ["Remove admin", "إزالة الأدمن"],
  bResetLog: ["Reset log", "تفريغ السجل"],
  bViewPerms: ["View permissions", "عرض الصلاحيات"],
  bEditPerms: ["Edit permissions", "تعديل الصلاحيات"],
  bSetDur: ["Set duration", "تحديد المدة"],
  bPermMute: ["Permanent mute", "كتم دائم"],
  bRemoveMute: ["Remove mute", "فك الكتم"],
  bRemoveWhite: ["Remove from white list", "شيله من الوايت ليست"],
  bPlayerLog: ["Player log", "سجل اللاعب"],
  noMuteTarget: ["You cannot mute this player.", "مش من صلاحيتك تكتم اللاعب ده."],
  noMuteOwner: ["You cannot mute the owner.", "مش من صلاحيتك تكتم الأونر."],
  noMuteAdmin: ["You cannot mute a moderator.", "مش من صلاحيتك تكتم مشرف."],
  bCustomize: ["Customize", "تخصيص"],
  wWipe: ["Delete everything stored about {n} player(s)?", "هتمسح كل حاجة متسجلة عن {n} لاعب؟"],
  wipedOk: ["Cleared {n}.", "اتمسح {n}."],
  nonePicked: ["Nobody picked.", "مختارتش حد."],
  bSelect: ["Select", "تحديد"],
  dSelAdmin: ["Moderators whose role will be withdrawn:", "المشرفون الذين ستُسحب رتبتهم:"],
  dSelWhite: ["Players leaving the white list:", "اللاعبون الخارجون من القائمة البيضاء:"],
  dSelMute: ["Mutes that will be lifted:", "اللاعبون الذين سيُفك كتمهم:"],
  dSelWipe: ["Tick every player whose data you want wiped. This cannot be undone.", "علّم على كل لاعب عايز تمسح بياناته. مفيش رجوع بعد كده."],
  bulkDone: ["Done: {n}", "تم: {n}"],
  bulkNames: ["Applied to: {list}", "اتنفّذ على: {list}"],
  andMore: ["and {n} more", "و{n} كمان"],
  wBulkCount: ["{n} selected", "محدد: {n}"],
  dSelWords: ["Words that will be removed:", "الكلمات التي ستُحذف:"],
  dSelMute: ["The mute will be lifted from:", "هيتفك الكتم عن:"],
  dSelWhite: ["These players leave the white list:", "هيخرجوا من القايمة البيضاء:"],
  histEmpty: ["No history yet.", "مفيش سجل لسه."],
  actPerm: ["permanent mute", "كتم دائم"],
  actTemp: ["mute", "كتم"],
  actUnmute: ["unmute", "فك كتم"],
  panelBusy: ["§cThe panel is busy. Close the open screen and tap the item again.", "§cاللوحة مشغولة. اقفل الشاشة المفتوحة واضغط على الأداة تاني."],
  bClearWarn: ["Clear warnings", "تصفير التحذيرات"],
  bMute: ["Mute", "كتم"],
  bUnmute: ["Unmute", "فك الكتم"],
  bNext: ["Next", "التالي"],
  bPrev: ["Previous", "السابق"],
  bAddMute: ["+ Add mute", "+ كتم لاعب"],
  bRemoveMuteList: ["Remove mute", "فك الكتم"],
  bBulk: ["Bulk add words", "إضافة كلمات بالجملة"],
  bYes: ["Yes", "نعم"],
  bNo: ["No", "لا"],
  chatPerms: ["Chat permissions", "صلاحيات الشات"],
  setPerms: ["Settings permissions", "صلاحيات الإعدادات"],
  pickAdmin: ["Pick an admin.", "اختار أدمن."],
  pickPlayer: ["Pick a player.", "اختار لاعب."],
  noAdmins: ["No admins.", "مفيش أدمنز."],
  noWords: ["No words yet.", "مفيش كلمات."],
  noMutes: ["Nobody is muted.", "مفيش حد مكتوم."],
  noPlayers: ["No players.", "مفيش لاعبين."],
  logEmpty: ["Empty.", "فاضي."],
  matchOn: ["Match inside other words: ON", "مطابقة داخل كلمات أخرى: مفعّل"],
  matchOff: ["Match inside other words: OFF", "مطابقة داخل كلمات أخرى: متوقف"],
  permanent: ["Permanent", "دائم"],
  remaining: ["Remaining: {t}", "الباقي: {t}"],
  warnCount: ["Warnings: {n} of {limit}", "التحذيرات: {n} من {limit}"],
  stateLbl: ["State: {s}", "الحالة: {s}"],
  stOwner: ["owner", "أونر"],
  stAdmin: ["admin", "أدمن"],
  stMuted: ["muted", "مكتوم"],
  stClean: ["clean", "نضيف"],
  mutedBy: ["Muted by {b} at {t}", "كتمه {b} في {t}"],
  fldWord: ["Word", "الكلمة"],
  fldMatch: ["Match inside other words", "مطابقة داخل كلمات أخرى"],
  fldName: ["Name (typed name wins)", "الاسم (اللي تكتبه بيكسب)"],
  fldDur: ["Duration (30m / 2h / 3d)", "المدة (30m / 2h / 3d)"],
  fldPerm: ["Permanent", "دائم"],
  fldReason: ["Reason (optional)", "السبب (اختياري)"],
  fldOnline: ["Online player", "لاعب أونلاين"],
  fldWarnEn: ["Warning text (English)", "نص التحذير (إنجليزي)"],
  fldWarnAr: ["Warning text (Arabic)", "نص التحذير (عربي)"],
  fldMuteEn: ["Mute text (English)", "نص الكتم (إنجليزي)"],
  fldMuteAr: ["Mute text (Arabic)", "نص الكتم (عربي)"],
  fldBulk: ["One word per line, or commas", "كلمة في كل سطر أو بفاصلة"],
  fldReason2: ["Reason", "السبب"],
  setLang: ["Language: {v}", "اللغة: {v}"],
  setFilter: ["Filter: {v}", "الفلتر: {v}"],
  setWarn: ["Warnings before mute: {v}", "التحذيرات قبل الكتم: {v}"],
  setDur: ["Mute duration: {v}", "مدة الكتم: {v}"],
  setReset: ["Warning reset: {v}", "تصفير التحذيرات: {v}"],
  setExempt: ["Exempt owners and admins: {v}", "استثناء الأونر والأدمنز: {v}"],
  setWarnText: ["Warning text", "نص التحذير"],
  setMuteText: ["Mute text", "نص الكتم"],
  setBulk: ["Bulk add words", "إضافة كلمات بالجملة"],
  setNotify: ["Notify me: {v}", "تنبيهي: {v}"],
  setGroupNotify: ["Group notifications: {v}", "تجميع التنبيهات: {v}"],
  setGroupNotifyTitle: ["Grouped notifications", "تنبيهات مجمّعة"],
  dGroupNotify: ["One line per burst instead of one line per message.\n\nWhile this is on, the alerts you get for blocked messages are collected for five seconds, then sent as one line with how many messages were blocked and who sent them. Nothing is lost from the log, and the filter keeps blocking and muting as usual.\n\nTurning this on turns \"Notify me\" on. Turning \"Notify me\" off turns this off too.", "سطر واحد لكل دفعة بدل سطر لكل رسالة.\n\nطول ما المفتاح ده شغال، تنبيهات الرسائل المحجوبة بتتجمع خمس ثواني وبعدين تتبعت في سطر واحد فيه عدد الرسائل المحجوبة ومين بعتها. مفيش حاجة بتضيع من السجل، والفلتر بيفضل يحجب ويكتم زي ما هو.\n\nتشغيل المفتاح ده بيشغّل «تنبيهي». وإطفاء «تنبيهي» بيطفّيه معاه."],
  bGroupOn: ["Turn grouping on", "شغّل التجميع"],
  bGroupOff: ["Turn grouping off", "قفّل التجميع"],
  gNotif: ["\u00a77[Chat Filter] \u00a7f{n} blocked\u00a77 - {who} - last word: ({w})", "\u00a77[فلتر الشات] \u00a7f{n} محجوبة\u00a77 - {who} - آخر كلمة: ({w})"],
  setWordWarn: ["Mutes at: {v}", "بيكتم عند: {v}"],
  setWordWarnTitle: ["Warnings before mute", "التحذيرات قبل الكتم"],
  wordWarnBody: ["{w}\n\nThis is the player's total warnings at which this word mutes them. Zero mutes on the first hit, with no warning line.", "{w}\n\nده مجموع تحذيرات اللاعب اللي عنده الكلمة دي بتكتمه. والصفر معناه كتم من أول مرة من غير رسالة تحذير."],
  wordWarnDefault: ["Default (world setting)", "افتراضي (إعداد المود)"],
  wordWarnInstant: ["Instant mute", "كتم فوري"],
  wordWarnRange: ["Type a whole number from 0 to {max}. Zero mutes at once.", "اكتب رقم من 0 لـ {max}. والصفر معناه كتم فوري."],
  bWordWarnReset: ["Reset word warning counts", "رجّع الكلمات المخصصة لافتراضي"],
  wwResetBody: ["{n} word(s) have their own number. They go back to the world setting. The warnings players already have are not touched.", "{n} كلمة لها رقم خاص. هترجع لإعداد المود. وتحذيرات اللاعبين زي ما هي."],
  wwResetNone: ["§cNo word has its own warning count right now.", "§cمفيش كلمة لها عدد تحذيرات خاص دلوقتي."],
  wwResetDone: ["§aReset {n} word(s) to the world setting.", "§7رجعت {n} كلمة لإعداد المود."],
  wwResetMoved: ["§eThe list changed while the confirmation was open. Nothing was reset; here is the new count.", "§eالقايمة اتغيرت والشاشة مفتوحة. مفيش حاجة اتغيرت؛ ده العدد الجديد."],
  on: ["ON", "مفعّل"],
  off: ["OFF", "متوقف"],
  rDay: ["1 day", "يوم"],
  rWeek: ["1 week", "أسبوع"],
  rMonth: ["1 month", "شهر"],
  rCustom: ["Custom", "مخصص"],
  rNever: ["Never", "أبداً"],
  dCustom: ["Custom duration", "مدة مخصصة"],
  noTag: ["§cYou have no tag. Owner or admin only.", "§cمش معاك تاج. الأونر أو الأدمن بس."],
  noPerm: ["§cYou do not have that permission.", "§cمش معاك الصلاحية دي."],
  saved: ["§aSaved.", "§7تم الحفظ."],
  gone: ["§cThat player left the world.", "§cاللاعب خرج من العالم."],
  noPlayer: ["§cPlayer not found online.", "§cمش لاقي اللاعب ده أونلاين."],
  notMuted: ["§cThat player is not muted.", "§cاللاعب ده مش مكتوم."],
  wordEmpty: ["§cThe word is empty.", "§cالكلمة فاضية."],
  wordExists: ["§cThat word already exists.", "§cالكلمة دي موجودة أصلاً."],
  saveFail: ["§cSave failed: the world storage is full. Remove some words or players, then try again.", "§cالحفظ فشل: ذاكرة العالم امتلت. امسح شوية كلمات أو لاعبين وجرب تاني."],
  setClean: ["auto-delete inactive players: {v}", "حذف اللاعبين غير النشطين: {v}"],
  cleanPick: ["How long a player's record is kept after their last visit.", "المدة اللي بيانات اللاعب بتتحفظ بعدها من آخر زيارة."],
  cleanNever: ["never", "أبدًا"],
  unknownPlayer: ["unknown player", "لاعب غير معروف"],
  muteEnded: ["§aYour mute has ended.", "§7انتهى الكتم عنك."],
  muteWordLine: ["§cThe blocked word: ({w})", "§cالكلمة اللي اتحجبت: ({w})"],
  panelReady: ["§a[Chat Filter] panel ready. chat: {c} | role: {r}", "§7[فلاتر الشات] البانل جاهز. الفلتر: {c} | رتبتك: {r}"],
  cmdList: ["§e!cf panel / add / remove / list / clear / mute / unmute / status / export / import", "§e!cf panel / add / remove / list / clear / mute / unmute / status / export / import"],
  importSkip: ["§e{k} were left out (too long or over the limit).", "§e{k} كلمة اتجاهلت (طويلة أو فوق الحد)."],
  skipOff: ["filter is off", "الفلتر مقفول"],
  skipWhite: ["you are on the white list, so your messages are not filtered", "انت في القايمة البيضاء فكلامك مش بيتفلتر"],
  skipExempt: ["staff are exempt while the exempt switch is on", "الإدارة مستثناة ومفتاح الاستثناء شغال"],
  bSearch: ["Search", "بحث"],
  copyLbl: ["{n} words, comma separated", "{n} كلمة مفصولة بفواصل"],
  shortWarn: ["§e«{w}» is short or very common. Blocking it will block a lot of ordinary chat. Add it anyway?", "§e«{w}» كلمة قصيرة أو شائعة. حجبها هيحجب كلام عادي كتير. تحب تضيفها برضه؟"],
  bCancel: ["Cancel", "إلغاء"],
  bClearSearch: ["Clear search", "مسح البحث"],
  searchLbl: ["Search", "ابحث"],
  searchHint: ["type a word or part of it", "اكتب كلمة أو جزء منها"],
  searchActive: ["search: {q}", "بحث: {q}"],
  noMatch: ["§cNothing matches that search.", "§cمفيش حاجة مطابقة للبحث ده."],
  noWhiteSelf: ["§cYou cannot put yourself on the white list.", "§cمش مسموح تضيف نفسك في القائمة البيضاء."],
  noWhiteStaff: ["§cOnly the owner can put an owner or a moderator on the white list.", "§cالأونر وحده يقدر يضيف أونر أو مشرف للقائمة البيضاء."],
  panelStuck: ["§cThe panel stopped responding. Tap the item again to reopen it.", "§cاللوحة مش بتستجيب. اضغط على الأداة تاني عشان تفتحها من جديد."],
  importNone: ["§cNothing was added: those words are already in the list.", "§cمفيش حاجة اتضافت: الكلمات دي موجودة في القائمة بالفعل."],
  importDone: ["§aImported {n}. {d} were already there. {s} are short or common words, check them.", "§aاتضافت {n}. و{d} كانوا موجودين. و{s} كلمات قصيرة أو شائعة، راجعهم."],
  daysN: ["{n} days", "{n} يوم"],
  bClean: ["Delete old players", "مسح اللاعبين القدامى"],
  cleanNone: ["§cThere are no old players to delete right now.", "§cمفيش لاعبين قدامى يتمسحوا دلوقتي."],
  cleanConfirmBody: ["§e{n} player records will be deleted. They have no warnings, no mute, no history and no role. This cannot be undone.", "§eهيتمسح {n} لاعب. ملهمش تحذيرات ولا كتم ولا سجل ولا صلاحية. ومش هينفع ترجعهم."],
  cleanDone: ["§aDeleted {n} player records.", "§7اتمسح {n} لاعب."],
  wordAdded: ["§aAdded: ", "§7اتضافت: "],
  wordRemoved: ["§aRemoved: ", "§7اتشالت: "],
  wordNotFound: ["§cThat word is not in the list.", "§cالكلمة دي مش في القائمة."],
  listCleared: ["§aThe list is empty now.", "§7القائمة اتفرغت."],
  logReset: ["§aThe log was cleared.", "§7السجل اتفضى."],
  adminAdded: ["§aAdmin added: ", "§7اتضاف أدمن: "],
  adminRemoved: ["§cRemoved: ", "§cاتشال: "],
  adminPending: [" §7(takes effect on next join)", " §7(هيتنفذ أول ما يدخل)"],
  revokedJoin: ["§cYour admin tag was removed.", "§cاتشال منك تاج الأدمن."],
  nowAdmin: ["§aYou were made admin.", "§7اتعينت أدمن على الشات."],
  nowOwnerMsg: ["§aYou are now the owner. Tap the Chat Filter item to open the panel.", "§aانت بقيت الأونر. اضغط على أداة فلتر الشات عشان تفتح البانل."],
  nowAdminMsg: ["§aYou are now a moderator. Tap the Chat Filter item to open the panel.", "§aانت بقيت مشرف. اضغط على أداة فلتر الشات عشان تفتح البانل."],
  youMuted: ["§cYou were muted for {m}.", "§cاتكتمت {m}."],
  mutedTry: ["§cYou are muted. {t} left.", "§cانت مكتوم. فاضل {t}."],
  warnHit: ["§eWarning {n} of {limit}.", "§eتحذير {n} من {limit}."],
  unmutedOk: ["§aUnmuted: ", "§7اتفك الكتم عن "],
  blocked: ["§7[{p}] blocked: {w}", "§7[{p}] اتحجب: {w}"],
  permNone: ["none", "لا شيء"],
  helpBody: [
    "§7Press the panel item to open.\n\n§6§lAdmin List:§7 who is a moderator and what each one may do. Only the owner adds or removes moderators.\n\n§6§lWords:§7 the blocked words. Tap a word to flip its matching or to remove it.\n\n§6§lMute List:§7 everyone muted now, with the time left. Mute a player, or lift the mute from several at once.\n\n§6§lInfo Players:§7 every player, online or offline, with warnings and mute state. A change to an offline player applies when that player joins.\n\n§6§lSettings:§7 language, filter on or off, warnings before mute, mute duration, warning reset, exemptions, and the warning and mute texts.\n\n§6§lLog:§7 the last §ahundred§7 actions.\n\n§7Type §b!cf§7 in chat to list the commands.",
    "§7اضغط على أداة اللوحة لفتحها.\n\n§6§lقائمة المشرفين:§7 من هو مشرف، وما يستطيع كل واحد فعله. والمالك وحده يضيف المشرفين ويحذفهم.\n\n§6§lالكلمات المحجوبة:§7 الكلمات التي يحجبها الفلتر. اضغط على كلمة لتقلب مطابقتها أو لتحذفها.\n\n§6§lقائمة المكتومين:§7 كل من هو مكتوم الآن، مع الوقت المتبقي. تكتم لاعبًا، أو تفك الكتم عن عدة لاعبين مرة واحدة.\n\n§6§lبيانات اللاعبين:§7 كل لاعب، متصلًا كان أو غير متصل، مع تحذيراته وحالة كتمه. والتعديل على لاعب غير متصل يُطبق عند دخوله.\n\n§6§lالإعدادات:§7 اللغة، وتشغيل الفلتر، والتحذيرات قبل الكتم، ومدة الكتم، وتصفير التحذيرات، والاستثناءات، ونص التحذير والكتم.\n\n§6§lالسجل:§7 آخر §aمئة§7 إجراء.\n\n§7اكتب §b!cf§7 في الدردشة لعرض الأوامر."
  ]
};

S.setColors = ["Colors", "الألوان"];
S.setPersonal = ["Personal settings", "إعدادات شخصية"];
S.panelChatHint = ["§eLeave the chat to show the panel.", "§eاخرج من الشات لإظهار البانل."];
S.bClosePanel = ["Close panel", "إغلاق البانل"];
S.dPersonal = ["Your own settings. They do not change anything for anyone else.", "إعداداتك انت، مش بتغير حاجة عند حد تاني."];
S.colorsReset = ["Reset colours", "ترجيع الألوان"];
S.pickColor = ["Pick a colour.", "اختار لون."];
S.colAdd = ["Add buttons", "أزرار الإضافة"];
S.colBack = ["Back button", "زر الرجوع"];
S.colDanger = ["Remove / Clear / Reset", "الحذف والتفريغ والتصفير"];
S.colOn = ["ON value", "قيمة مفعّل"];
S.colOff = ["OFF value", "قيمة متوقف"];
S.colTime = ["Times and durations", "الأوقات والمدد"];
S.colNum = ["Numbers and language", "الأرقام واللغة"];
S.colPreview = ["Current colour", "اللون الحالي"];
S.helpTitle = ["Help", "مساعدة"];
S.helpPick = ["§7Tap a topic.", "§7اختر موضوعًا."];
S.t1 = ["Overview", "نظرة عامة"];
S.t2 = ["Admin List", "قائمة المشرفين"];
S.t3 = ["Words", "الكلمات المحجوبة"];
S.t4 = ["Mute List", "قائمة المكتومين"];
S.t5 = ["Info Players", "بيانات اللاعبين"];
S.t6 = ["White List", "القائمة البيضاء"];
S.t7 = ["Settings", "الإعدادات"];
S.t8 = ["Permissions", "الصلاحيات"];
S.t9 = ["Log", "السجل"];
S.t10 = ["Chat commands", "أوامر الدردشة"];
S.t11 = ["Troubleshooting", "حل المشكلات"];
S.h1 = ["§7This add-on provides a chat management panel inside the game. It blocks disallowed words, warns the player who writes them, mutes that player when it repeats, and gives each moderator only the permissions the owner chooses.\n\n§6§lOpening the panel:\n§71. Take the item named §bChat Filter§7 from the Creative inventory.\n2. Hold it in your hand and tap the screen.\n3. The panel appears, showing your role, the number of blocked words, the messages blocked today and the build number.\n\n§6§lIf the panel does not appear:\n§7The message §4\"No role\"§7 means that you are neither the owner nor a moderator. The owner grants the role from the §bAdmin List§7.\n\n§6§lSelecting several items at once:\n§7Five lists carry a §bSelect§7 button: words, moderators, muted players, the white list and player data. It opens a switch beside every name; tick what you want and press §bSubmit§7. Closing the form without submitting changes nothing.\n\n§6§lWhat the add-on stores:\n§7Words, moderators, mutes, the white list, settings and the log. All of it is saved inside the world and survives closing the game.\n\n§6§lPermissions:\n§7The owner always holds every permission, a moderator holds only what was granted, and an ordinary player cannot open the panel.", "§7توفر هذه الإضافة لوحة إدارة للدردشة داخل اللعبة: تحجب الكلمات غير المناسبة، وتنبّه من يكتبها، ثم تكتمه عند تكرارها، وتمنح كل مشرف الصلاحيات التي يحددها المالك.\n\n§6§lطريقة الفتح:\n§7١. خُذ الأداة المسماة §bChat Filter§7 من قائمة الإبداع.\n٢. ضعها في يدك ثم اضغط على الشاشة.\n٣. تظهر اللوحة، وفي أعلاها رتبتك، وعدد الكلمات المحجوبة، وعدد الرسائل المحجوبة اليوم، ورقم الإصدار.\n\n§6§lإذا لم تظهر اللوحة:\n§7تعني رسالة §4«لا تحمل رتبة»§7 أنك لست مالكًا ولا مشرفًا، ويمنحك المالك الرتبة من قائمة §bالمشرفين§7.\n\n§6§lتحديد عدة عناصر مرة واحدة:\n§7تحتوي خمس قوائم على زر §b«تحديد»§7: الكلمات، والمشرفون، والمكتومون، والقائمة البيضاء، وبيانات اللاعبين. يفتح الزر مفتاحًا بجانب كل اسم؛ حدد ما تريده ثم اضغط §b«تنفيذ»§7. وإغلاق النموذج دون تنفيذ لا يغيّر شيئًا.\n\n§6§lما تحفظه الإضافة:\n§7الكلمات، والمشرفون، والكتم، والقائمة البيضاء، والإعدادات، والسجل. يُحفظ كل ذلك داخل العالم ويبقى بعد إغلاق اللعبة.\n\n§6§lالصلاحيات:\n§7المالك يملك كل الصلاحيات دائمًا، والمشرف يملك ما مُنح له فقط، واللاعب العادي لا يستطيع فتح اللوحة."];
S.h2 = ["§7Every player who holds a moderator role, by name.\n\n§6§lViewing permissions:\n§7Tap a name to open its screen, which shows the number of permissions and a button to list them one by one.\n\n§6§lAdding a moderator:\n§7Press §b+ Add moderator§7 at the bottom, then type the player's name or pick an online player. The role is granted immediately if the player is online; otherwise it applies the first time that player joins.\n\n§6§lRemoving a moderator:\n§7Open the name and choose §bRemove moderator§7. The role and the permissions are withdrawn, and the log is kept.\n\n§6§lRemoving several moderators at once:\n§7The §bSelect§7 button opens a form with a switch beside every moderator. Tick them and press §bSubmit§7: a screen then shows how many you chose and who they are, and asks before the role is withdrawn.\n\n§6§lSearch:\n§7The §bSearch§7 button filters the list by name while you type, and §bClear search§7 restores it.\n\n§6§lAdding an owner:\n§7The §b+ Add owner§7 button at the bottom appears to the owner only. It grants the owner tag, after which that player has the same power as you: adding moderators, editing their permissions and removing them. If the player is offline, the tag applies the first time they join.\n\n§4Warning:§7 an owner can never be muted or restricted, so add only someone you trust. Any player carrying the owner tag counts as an owner, even if the tag was granted by a command inside the game.\n\n§6§lEditing permissions:\n§7From the moderator's screen choose §bEdit permissions§7, turn each permission on or off, then press §bSave§7. The change applies at once.\n\n§6§lImportant notes:\n§7- Only the owner adds, removes and edits moderators.\n- A moderator cannot mute the owner or another moderator.\n- The owner can never be muted or restricted.", "§7تعرض هذه الشاشة كل من يحمل رتبة مشرف، مع اسم كل واحد منهم.\n\n§6§lعرض الصلاحيات:\n§7اضغط على اسم المشرف لتفتح شاشته، وفيها عدد صلاحياته، وزر §b«عرض الصلاحيات»§7 لتفصيلها واحدة واحدة.\n\n§6§lإضافة مشرف:\n§7اضغط زر §b«+ إضافة مشرف»§7 في أسفل القائمة، ثم اكتب اسم اللاعب أو اختره من المتصلين. تُمنح له الرتبة فورًا إن كان متصلًا، وإن كان غير متصل فتُطبَّق أول مرة يدخل فيها.\n\n§6§lإزالة مشرف:\n§7افتح اسم المشرف ثم اختر §b«إزالة المشرف»§7. تُسحب منه الرتبة والصلاحيات، ويبقى سجله محفوظًا.\n\n§6§lإزالة عدة مشرفين مرة واحدة:\n§7يفتح زر §b«تحديد»§7 نموذجًا فيه مفتاح بجانب كل مشرف. حدد من تريد ثم اضغط §b«تنفيذ»§7، فتظهر شاشة تعرض عدد من اخترتهم وأسماءهم، وتسألك قبل سحب الرتبة.\n\n§6§lالبحث:\n§7يفلتر زر §b«بحث»§7 القائمة بالاسم أثناء الكتابة، ويعيدها زر §b«مسح البحث»§7 كما كانت.\n\n§6§lإضافة أونر:\n§7أسفل القائمة زر §b«+ إضافة أونر»§7 لا يظهر إلا للمالك. يمنح اللاعب تاج المالك، فيصبح مثل المالك في كل شيء: يضيف المشرفين ويعدل صلاحياتهم ويحذفهم. وإن أضفته وهو غير متصل، يُطبَّق التاج أول ما يدخل العالم.\n\n§4تنبيه:§7 لا يمكن كتم الأونر ولا تقييده، فأضف فقط من تثق به. وكل لاعب يحمل تاج owner يُعد أونرًا حتى لو مُنح التاج بأمر داخل اللعبة.\n\n§6§lتعديل الصلاحيات:\n§7من شاشة المشرف اختر §b«تعديل الصلاحيات»§7، ثم فعّل أو أطفئ كل صلاحية على حدة، ثم اضغط §b«حفظ»§7. يسري التعديل فورًا.\n\n§6§lملاحظات مهمة:\n§7- المالك وحده يضيف المشرفين ويحذفهم ويعدل صلاحياتهم.\n- لا يستطيع المشرف كتم المالك ولا كتم مشرف آخر.\n- لا يمكن كتم المالك أو تقييده بأي حال."];
S.h3 = ["§7Every word the filter blocks, with the number of words and the number of messages blocked today.\n\n§6§lUsing the list:\n§7- Tap any word to open its options: its number, partial matching, and removing it.\n- §bMutes at: N§7 is the total of warnings at which that word mutes the player. §bDefault (world setting)§7 follows the warning count in Settings, and §bInstant mute§7 mutes on the first message. Zero mutes at once, sends no warning, and never tells the player which word it was.\n- §bPartial match§7: when on, the word is caught even inside a longer word; when off, only as a standalone word.\n- §bRemove word§7 deletes it from the list for good.\n- The add button takes one word, and a duplicate is never added twice.\n- §bBulk add§7, from Settings, takes several words at once, separated by commas or new lines.\n- §bTest a message§7 lets you type a sentence and see which word would be caught before you post it.\n- §bCopy all words§7 opens a screen holding every word on one line separated by commas, in a field you can select and copy. It shows §aa hundred words§7 at a time; next moves on, and the last screen carries back.\n- §bSearch§7 filters the list while you type, and §bClear search§7 restores it.\n- §bSelect§7 opens a form with a switch beside every word, so several words can be removed at once; it follows the search, so search first to narrow it. After you submit, a screen shows how many words you chose and which ones, and asks before they are removed.\n- §bApply matching to all§7 turns partial matching on or off for every word at once.\n- §bClear all§7 deletes the whole list and cannot be undone.\n\n§6§lHow the filter works:\n§7It cleans the message of diacritics, tatweel, symbols and extra spaces, then compares it with the blocked words. It also catches a word written with gaps between its letters, such as §bk e l b§7. On a match the message is removed before anyone sees it, the block is logged, and the sender is warned.\n\n§6§lA message with several blocked words:\n§7The filter looks at every blocked word in it and acts on the lowest number among them; when two are equal, the first word in the message decides. The message adds §aone§7 warning however many words it held, and a word set to zero mutes at once.", "§7تعرض هذه الشاشة كل كلمة يحجبها الفلتر، مع عدد الكلمات وعدد الرسائل المحجوبة اليوم.\n\n§6§lالاستخدام:\n§7- اضغط على أي كلمة لتفتح خياراتها: رقمها، والمطابقة الجزئية، وحذفها.\n- رقم الكلمة هو عدد التحذيرات الذي إذا بلغه اللاعب كُتم بسببها، ويظهر في خيارات الكلمة. ويمكن تركه على §b«افتراضي»§7 فيتبع عدد التحذيرات المحدد في الإعدادات، أو ضبطه على §b«كتم فوري»§7 فيكتم من أول رسالة. والصفر يكتم فورًا، ولا يُرسل تحذيرًا، ولا يبيّن للاعب الكلمة التي كُتم بسببها.\n- §b«المطابقة الجزئية»§7: عند تشغيلها تُكتشف الكلمة حتى لو كانت داخل كلمة أطول، وعند إيقافها لا تُكتشف إلا إذا جاءت كلمة مستقلة.\n- §b«حذف الكلمة»§7: يزيلها من القائمة نهائيًا.\n- زر الإضافة يأخذ كلمة واحدة، ولا تُضاف الكلمة المكررة مرتين.\n- §b«الإضافة بالجملة»§7 من الإعدادات: تضيف عدة كلمات في وقت واحد، تفصل بينها بفاصلة أو بسطر جديد.\n- §b«تجربة رسالة»§7: تكتب جملة لترى أي كلمة ستُكتشف فيها قبل أن تنشرها.\n- §b«نسخ كل الكلمات»§7: يفتح شاشة فيها كل الكلمات في سطر واحد تفصل بينها فواصل، داخل خانة تستطيع تحديد ما فيها ونسخه. وتعرض §aمئة كلمة§7 في المرة، وزر التالي ينقلك إلى ما بعدها، والشاشة الأخيرة فيها زر الرجوع.\n- §b«بحث»§7: يفلتر القائمة أثناء الكتابة، و§b«مسح البحث»§7 يعيدها كما كانت.\n- §b«تحديد»§7: يفتح نموذجًا فيه مفتاح بجانب كل كلمة، فتُحذف عدة كلمات مرة واحدة، ويتبع البحث، فابحث أولًا إن أردت حصرها. وبعد التنفيذ تظهر شاشة تعرض عدد الكلمات التي اخترتها وأيها، وتسألك قبل حذفها.\n- §b«تطبيق المطابقة على الكل»§7: يشغل المطابقة الجزئية أو يوقفها لكل الكلمات مرة واحدة.\n- §b«تفريغ الكل»§7: يحذف القائمة كلها، ولا يمكن التراجع عنه.\n\n§6§lكيف يعمل الفلتر:\n§7ينظف الرسالة من التشكيل والتطويل والرموز والمسافات الزائدة، ثم يقارنها بالكلمات المحجوبة. ويكتشف الكلمة أيضًا إذا كُتبت بحروف متفرقة مثل §bك ل ب§7. وعند الاكتشاف تُحذف الرسالة قبل أن يراها أحد، ويُسجَّل الحجب، ويُنَبَّه صاحبها.\n\n§6§lرسالة فيها عدة كلمات محجوبة:\n§7ينظر الفلتر في كل كلماتها المحجوبة ويحكم بأقل رقم فيها، وعند التساوي تُحسب الكلمة الأولى في الرسالة. وتضيف الرسالة تحذيرًا §aواحدًا§7 مهما كان عدد كلماتها، والكلمة التي رقمها صفر تكتم فورًا."];
S.h4 = ["§7Everyone muted at this moment, with the time left beside each name, or the word permanent.\n\n§6§lMuting a new player:\n§7Press the add button at the bottom, type a name or pick an online player, then choose a duration from the list.\n\n§6§lSetting a mute duration:\n§7From the player's screen press §bSet duration§7. A list of ready durations appears, from ten minutes to thirty days, along with permanent mute and custom duration. Custom duration opens a form for the length and the reason; write the length as a number followed by a unit: §bm§7 for minutes, §bh§7 for hours, §bd§7 for days, such as 30m, 2h or 7d.\n\n§6§lThe muted player's screen:\n§7- §bSet duration§7 opens a form with a duration field, a permanent switch and a reason field; the reason appears in the player log.\n- §bPermanent mute§7 keeps the player muted until you lift it.\n- §bRemove mute§7 lifts it at once and logs the action.\n\n§6§lUnmuting several players at once:\n§7The §bSelect§7 button opens a form with a switch beside every name. Tick them and press §bSubmit§7: a screen shows how many you chose and who they are, and asks before the mute is lifted.\n\n§6§lSearch:\n§7The §bSearch§7 button filters the muted list by name while you type, and §bClear search§7 restores it.\n\n§6§lNotes:\n§7- The longest temporary mute is §athirty days§7.\n- A mute survives the player leaving and rejoining.\n- The owner cannot be muted, and a moderator cannot mute another moderator.", "§7تعرض هذه الشاشة كل من هو مكتوم حاليًا، وبجانب كل اسم الوقت المتبقي أو كلمة «دائم».\n\n§6§lكتم لاعب جديد:\n§7اضغط زر الإضافة في أسفل القائمة، ثم اكتب اسم اللاعب أو اختره من المتصلين، ثم اختر المدة من القائمة.\n\n§6§lتحديد مدة الكتم:\n§7من شاشة اللاعب اضغط §b«تحديد المدة»§7، فتظهر قائمة مدد جاهزة من عشر دقائق إلى ثلاثين يومًا، ومعها «كتم دائم» و«مدة مخصصة». وتفتح المدة المخصصة نموذجًا تكتب فيه المدة والسبب، وتُكتب المدة برقم متبوع بوحدة: §bm§7 للدقائق، و§bh§7 للساعات، و§bd§7 للأيام، مثل 30m أو 2h أو 7d.\n\n§6§lشاشة اللاعب المكتوم:\n§7- §b«تحديد المدة»§7: تفتح نموذجًا فيه خانة للمدة، ومفتاح للكتم الدائم، وخانة للسبب، ويظهر السبب في سجل اللاعب.\n- §b«كتم دائم»§7: يجعله مكتومًا بلا نهاية حتى تفكّه.\n- §b«فك الكتم»§7: يرفع الكتم فورًا ويُسجَّل الإجراء.\n\n§6§lفك الكتم عن عدة لاعبين:\n§7يفتح زر §b«تحديد»§7 نموذجًا فيه مفتاح بجانب كل اسم. حدد من تريد ثم اضغط §b«تنفيذ»§7، فتظهر شاشة تعرض عدد من اخترتهم وأسماءهم، وتسألك قبل فك الكتم.\n\n§6§lالبحث:\n§7يفلتر زر §b«بحث»§7 قائمة المكتومين بالاسم أثناء الكتابة، ويعيدها زر §b«مسح البحث»§7 كما كانت.\n\n§6§lملاحظات:\n§7- أقصى مدة للكتم المؤقت §aثلاثون يومًا§7.\n- يبقى الكتم محفوظًا حتى لو خرج اللاعب من العالم وعاد.\n- لا يمكن كتم المالك، ولا يستطيع المشرف كتم مشرف آخر."];
S.h5 = ["§7Everyone who has ever joined, online or offline.\n\n§6§lWhat each row shows:\n§7- State: clean, warned or muted.\n- Warnings against the limit.\n- Time left when muted.\n- Whether the player is on the white list.\n- Who muted them, when, and why.\n\n§6§lThe player screen:\n§7Tap a name to open it: mute, unmute, clear warnings, and the player log.\n\n§6§lSelect:\n§7The button at the bottom opens a form with a switch beside every name. Tick the players whose data you want wiped and press §bSubmit§7: a screen shows how many you chose and who they are, and asks before the wipe. The wipe removes warnings, mutes, history, permissions and the white-list entry, and cannot be undone. The owner is never touched.\n\n§6§lSearch:\n§7The search button filters the list by name while you type.\n\n§6§lDeleting old players:\n§7The button at the bottom removes the records of players not seen for the period set in Settings, and who have no warnings, no mute, no history and no role. It tells you how many will go before deleting.\n\n§6§lNote:\n§7A change made to an offline player is saved and applies the moment that player joins.", "§7تعرض هذه الشاشة كل من دخل العالم يومًا، سواء كان متصلًا الآن أو غير متصل.\n\n§6§lما يظهر لكل لاعب:\n§7- الحالة: نظيف، أو محذَّر، أو مكتوم.\n- عدد التحذيرات مقابل الحد الأقصى.\n- الوقت المتبقي إن كان مكتومًا.\n- إن كان في القائمة البيضاء.\n- من كتمه ومتى، والسبب إن وُجد.\n\n§6§lشاشة اللاعب:\n§7اضغط على الاسم لتفتح شاشته، وفيها أزرار الكتم وفك الكتم وتصفير التحذيرات وسجل اللاعب.\n\n§6§lالتحديد:\n§7يفتح الزر في أسفل القائمة نموذجًا فيه مفتاح بجانب كل اسم. حدد اللاعبين الذين تريد مسح بياناتهم ثم اضغط §b«تنفيذ»§7، فتظهر شاشة تعرض عدد من اخترتهم وأسماءهم، وتسألك قبل المسح. ويشمل المسح التحذيرات والكتم والسجل والصلاحيات والوجود في القائمة البيضاء، ولا يمكن التراجع عنه. ولا يُمسّ المالك أبدًا.\n\n§6§lالبحث:\n§7يفلتر زر البحث القائمة بالاسم أثناء الكتابة.\n\n§6§lمسح اللاعبين القدامى:\n§7يحذف الزر في أسفل القائمة بيانات اللاعبين الذين لم يُروا منذ المدة المحددة في الإعدادات، ولا تحذيرات لهم ولا كتم ولا سجل ولا رتبة. ويعرض عددهم قبل الحذف.\n\n§6§lملاحظة:\n§7يُحفظ التعديل على اللاعب غير المتصل، ويُطبَّق أول ما يدخل."];
S.h6 = ["§7Anyone on the white list is never filtered, whatever they write.\n\n§6§lAdding:\n§7Press the add button and type the name.\n\n§6§lRemoving:\n§7Tap the name and choose §bRemove from white list§7.\n\n§6§lRemoving several at once:\n§7The §bSelect§7 button opens a form with a switch beside every name. Tick them and press §bSubmit§7: a screen shows how many you chose and who they are, and asks before they leave the list.\n\n§6§lSearch:\n§7The §bSearch§7 button filters the list by name while you type, and §bClear search§7 restores it.\n\n§6§lNotes:\n§7- Useful for moderators and guests you trust.\n- Muting a white-listed player removes them from the list automatically, because a mute outranks the exemption.\n- Names stay on the list even before that player has joined.", "§7من في القائمة البيضاء لا يُحجب كلامه مهما كتب، حتى لو احتوى كلمة محجوبة.\n\n§6§lالإضافة:\n§7اضغط زر الإضافة ثم اكتب الاسم.\n\n§6§lالإزالة:\n§7اضغط على الاسم لتفتح شاشته ثم اختر §b«الإزالة من القائمة البيضاء»§7.\n\n§6§lإزالة أكثر من واحد مرة واحدة:\n§7يفتح زر §b«تحديد»§7 نموذجًا فيه مفتاح بجانب كل اسم. حدد من تريد ثم اضغط §b«تنفيذ»§7، فتظهر شاشة تعرض عدد من اخترتهم وأسماءهم، وتسألك قبل إخراجهم من القائمة.\n\n§6§lالبحث:\n§7يفلتر زر §b«بحث»§7 القائمة بالاسم أثناء الكتابة، ويعيدها زر §b«مسح البحث»§7 كما كانت.\n\n§6§lملاحظات:\n§7- القائمة مفيدة للمشرفين والضيوف الذين تثق بهم.\n- إذا كتمت لاعبًا موجودًا في القائمة البيضاء أُزيل منها تلقائيًا، لأن الكتم أقوى من الاستثناء.\n- تحتفظ القائمة بالأسماء حتى لو لم يكن اللاعب قد دخل بعد."];
S.h7 = ["§7Everything the add-on does is controlled from this screen.\n\n§6§lLanguage:§7 switch between Arabic and English, saved per player.\n§6§lSounds:§7 on or off, saved per player.\n§6§lFilter:§7 turns blocking on or off for the whole world.\n§6§lWarnings before mute:§7 how many warnings a player receives before an automatic mute, for every word left on Default. The choices are §a1, 2, 3, 4, 5 and 10§7.\n§6§lWarning text:§7 the message the player receives on every block; §b{n}§7 is the warning number and §b{limit}§7 is the maximum.\n§6§lMute text:§7 the message the player receives when muted; §b{m}§7 is the duration.\n§6§lWarning reset:§7 how long warnings last before they reset. A day, a week, a month, a custom period, or never.\n§6§lMute duration:§7 the length applied automatically once the warnings run out.\n§6§lAuto-delete inactive players:§7 how long a player record is kept after the last visit. A week, two weeks, a month, two months, three, six, or never.\n§6§lExempt owner and moderators:§7 when on, their messages are never filtered and they are never muted.\n§6§lColours:§7 choose the colour of each kind of text in the panel, with a reset button.\n§6§lBulk add words:§7 adds several words at once.\n§6§lReset word warning counts:§7 puts every word back on the world setting, after showing how many words carry their own number; the warnings of the players are not touched. It needs the permission for changing the number of a word.\n§6§lNotifications:§7 when on, you receive a message every time the filter blocks something; saved per moderator. §bGrouped notifications§7, in Personal settings, send one message for a group of blocks instead of one for each.\n\n§6§lNote:§7 a row appears only for someone who holds its permission.", "§7من هذه الشاشة تتحكم في عمل الإضافة بالكامل.\n\n§6§lاللغة:§7 تبديل بين العربية والإنجليزية، ويُحفظ لكل لاعب على حدة.\n§6§lالأصوات:§7 تشغيل أو إيقاف أصوات اللوحة، ويُحفظ لكل لاعب.\n§6§lالفلتر:§7 تشغيل الحجب أو إيقافه في العالم كله.\n§6§lالتحذيرات قبل الكتم:§7 العدد الذي إذا بلغه اللاعب كُتم تلقائيًا، وهو الحد الذي تتبعه كل كلمة مضبوطة على «افتراضي»، والخيارات §a١ و٢ و٣ و٤ و٥ و١٠§7.\n§6§lنص التحذير:§7 الرسالة التي تصله عند كل حجب، وفيها §b{n}§7 رقم التحذير و§b{limit}§7 الحد الأقصى.\n§6§lنص الكتم:§7 الرسالة التي تصله عند الكتم، وفيها §b{m}§7 مدة الكتم.\n§6§lتصفير التحذيرات:§7 بعد كم من الوقت تُصفَّر تحذيرات اللاعبين، والخيارات يوم أو أسبوع أو شهر أو مدة مخصصة أو أبدًا.\n§6§lمدة الكتم:§7 المدة التي تُطبَّق تلقائيًا بعد نفاد التحذيرات.\n§6§lحذف اللاعبين غير النشطين:§7 مدة بقاء بيانات اللاعب بعد آخر زيارة، والخيارات أسبوع أو أسبوعان أو شهر أو شهران أو ثلاثة أو ستة أو أبدًا.\n§6§lاستثناء المالك والمشرفين:§7 عند تشغيله لا تُفلتر رسائلهم ولا يُكتمون.\n§6§lالألوان:§7 اختيار لون كل نوع من النصوص في اللوحة، مع زر لإعادة الضبط.\n§6§lإضافة كلمات بالجملة:§7 تضيف عدة كلمات في وقت واحد.\n§6§lإعادة الكلمات المخصصة إلى الافتراضي:§7 زر يعيد كل كلمة إلى إعداد المود بعد أن يعرض عدد الكلمات التي تحمل رقمًا خاصًا، ولا يمسّ تحذيرات اللاعبين. ويحتاج صلاحية تغيير رقم الكلمة.\n§6§lالإشعارات:§7 عند تشغيلها تصلك رسالة كلما حجب الفلتر شيئًا، وتُحفظ لكل مشرف على حدة. و§b«التنبيهات المجمّعة»§7 في الإعدادات الشخصية ترسل رسالة واحدة عن مجموعة من الحجبات بدل رسالة لكل حجب.\n\n§6§lملاحظة:§7 لا يظهر الصف إلا لمن يملك صلاحيته."];
S.h8 = ["§7Each moderator has a separate set of permissions chosen by the owner.\n\n§6§lChat permissions:\n§7mute, unmute, add word, remove word, clear list, clear warnings, white list.\n\n§6§lSettings permissions:\n§7filter, warnings before mute, mute duration, exempt owner and moderators, warning text, mute text.\n\n§6§lHow to edit:\n§71. Open the Admin List.\n2. Tap the moderator's name.\n3. Choose §bEdit permissions§7.\n4. Turn each permission on or off, then press §bSave§7.\n\n§6§lNotes:\n§7- The owner always holds every permission and cannot be restricted.\n- The permission is checked on every action, so turning one off applies immediately.\n- A moderator sees only the rows whose permission they hold.", "§7لكل مشرف مجموعة صلاحيات منفصلة يحددها المالك.\n\n§6§lصلاحيات الدردشة:\n§7الكتم، وفك الكتم، وإضافة كلمة، وحذف كلمة، وتفريغ القائمة، وتصفير التحذيرات، والقائمة البيضاء.\n\n§6§lصلاحيات الإعدادات:\n§7الفلتر، والتحذيرات قبل الكتم، ومدة الكتم، واستثناء المالك والمشرفين، ونص التحذير، ونص الكتم.\n\n§6§lطريقة التعديل:\n§7١. افتح قائمة المشرفين.\n٢. اضغط على اسم المشرف.\n٣. اختر §b«تعديل الصلاحيات»§7.\n٤. فعّل أو أطفئ ما تريد ثم اضغط §b«حفظ»§7.\n\n§6§lملاحظات:\n§7- المالك يملك كل الصلاحيات دائمًا ولا يمكن تقييده.\n- تُفحص الصلاحية عند كل إجراء، فإن أُطفئت أثناء العمل سرَى الإيقاف فورًا.\n- لا يرى المشرف في اللوحة إلا الصفوف التي يملك صلاحيتها."];
S.h9 = ["§7Every administrative action is recorded here, up to the last §ahundred§7.\n\n§6§lWhat is logged:\n§7- Adding, removing or clearing words.\n- Muting and unmuting a player, and changing a mute duration.\n- Clearing warnings, and changing the warning count or the automatic mute duration.\n- Editing permissions, and adding or removing moderators.\n- Changing settings, and wiping a player's data.\n\n§6§lWords log button:\n§7Opens a separate screen with the last §athirty§7 blocked messages, each with its time, the player who wrote it, and the word that was caught.\n\n§6§lBrowsing:\n§7§aTwenty§7 entries per page, with previous and next buttons.\n\n§6§lResetting:\n§7A dedicated button clears the whole log, and it cannot be undone. Only the owner can reset it; moderators can read it.", "§7يُسجَّل هنا كل إجراء إداري داخل الإضافة، ويُحفظ آخر §aمئة§7 إجراء.\n\n§6§lما يُسجَّل:\n§7- إضافة كلمة أو حذفها أو تفريغ القائمة.\n- كتم لاعب أو فك الكتم عنه، وتغيير مدة الكتم.\n- تصفير التحذيرات، وتغيير عددها أو مدة الكتم التلقائي.\n- تعديل الصلاحيات، وإضافة المشرفين وإزالتهم.\n- تغيير الإعدادات، ومسح بيانات لاعب.\n\n§6§lزر سجل الكلمات:\n§7يفتح شاشة مستقلة تعرض آخر §aثلاثين§7 رسالة محجوبة، ومع كل واحدة وقتها، ومن كتبها، والكلمة التي اكتُشفت فيها.\n\n§6§lالتنقل:\n§7§aعشرون§7 إجراءً في الصفحة، مع زرَّي السابق والتالي.\n\n§6§lالتفريغ:\n§7زر مخصص يمسح السجل كله، ولا يمكن التراجع عنه. والمالك وحده يستطيع ذلك، أما المشرفون فيقرؤونه فقط."];
S.h10 = ["§7Every command works from ordinary chat and obeys the same permissions as the panel.\n\n§b!cf§7\nShows the list of commands.\n\n§b!cf panel§7\nOpens the panel. Owner and moderators only.\n\n§b!cf add <word>§7\nAdds a blocked word. If the word is very short or very common, the panel asks for confirmation first. Requires the add permission.\n\n§b!cf remove <word>§7\nRemoves a word from the list. Requires the remove permission.\n\n§b!cf list§7\nShows how many words there are, then the list.\n\n§b!cf clear§7\nDeletes the whole word list and cannot be undone. Requires the clear permission.\n\n§b!cf mute <name>§7\nMutes an online player for the default duration set in Settings. Requires the mute permission.\n\n§b!cf unmute <name>§7\nUnmutes a player; without a name it unmutes you. Requires the unmute permission.\n\n§b!cf status§7\nShows your own state: muted and how long is left, or your warning count.\n\n§b!cf export§7\nPrints every blocked word on one line, separated by commas, so you can copy it.\n\n§b!cf import <words>§7\nAdds words separated by commas or new lines, skips the ones already there, and reports how many were added and how many are short or common.\n\n§6§lNotes:§7 write names exactly as they appear in the game. A single chat message holds a limited number of characters, so import large lists in several batches.", "§7تعمل كل الأوامر من الدردشة العادية، وتخضع للصلاحيات نفسها التي تخضع لها اللوحة.\n\n§b!cf§7\nيعرض قائمة الأوامر.\n\n§b!cf panel§7\nيفتح اللوحة. للمالك والمشرفين فقط.\n\n§b!cf add <كلمة>§7\nيضيف كلمة إلى قائمة الحجب. وإن كانت الكلمة قصيرة جدًا أو شائعة طلبت اللوحة تأكيدك أولًا. يحتاج صلاحية الإضافة.\n\n§b!cf remove <كلمة>§7\nيحذف كلمة من القائمة. يحتاج صلاحية الحذف.\n\n§b!cf list§7\nيعرض عدد الكلمات ثم القائمة.\n\n§b!cf clear§7\nيحذف قائمة الكلمات بالكامل، ولا يمكن التراجع عنه. يحتاج صلاحية تفريغ القائمة.\n\n§b!cf mute <اسم>§7\nيكتم لاعبًا متصلًا بالمدة الافتراضية المحددة في الإعدادات. يحتاج صلاحية الكتم.\n\n§b!cf unmute <اسم>§7\nيفك الكتم عن لاعب، وإن كتبت الأمر دون اسم فكّه عنك. يحتاج صلاحية فك الكتم.\n\n§b!cf status§7\nيعرض حالتك: مكتومًا وكم بقي، أو عدد تحذيراتك.\n\n§b!cf export§7\nيطبع كل الكلمات المحجوبة في سطر واحد مفصولة بفواصل، لتتمكن من نسخها.\n\n§b!cf import <كلمات>§7\nيضيف كلمات مفصولة بفواصل أو بأسطر جديدة، ويتجاوز الموجود منها، ويخبرك كم أُضيف وكم منها قصير أو شائع.\n\n§6§lملاحظات:§7 تُكتب الأسماء كما هي في اللعبة. والرسالة الواحدة في الدردشة تحمل عددًا محدودًا من الحروف، فاستورد القوائم الكبيرة على دفعات."];
S.h11 = ["§6§lThe panel does not open:\n§7- Make sure the item is in your hand and that you tap the screen.\n- Make sure you are the owner or a moderator.\n- Close the world and open it again.\n\n§6§lIt says the panel is busy:\n§7- Close any open screen, then tap the item again.\n- Do not tap twice quickly; the add-on never opens two screens at once.\n\n§6§lA word is not blocked:\n§7- Make sure the filter is on in Settings.\n- Use §bTest a message§7 to see whether the word is caught.\n- Make sure the word is not on the white list.\n- Make sure partial matching is on if the word sits inside a longer one.\n\n§6§lA moderator cannot do something:\n§7- Open their permissions and check that the permission is on.\n- Some rows appear only for someone who holds the permission.\n\n§6§lWarnings never reset:\n§7- Check the warning reset setting; if it is set to never, they do not reset on their own.", "§6§lاللوحة لا تفتح:\n§7- تأكد أن الأداة في يدك وأنك تضغط على الشاشة.\n- تأكد أنك مالك أو مشرف.\n- أغلق العالم ثم افتحه من جديد.\n\n§6§lظهرت رسالة أن اللوحة مشغولة:\n§7- أغلق أي شاشة مفتوحة ثم أعد الضغط على الأداة.\n- لا تضغط مرتين بسرعة، فالإضافة تمنع فتح شاشتين في الوقت نفسه.\n\n§6§lالكلمة لا تُحجب:\n§7- تأكد أن الفلتر مشغّل من الإعدادات.\n- استخدم زر §b«تجربة رسالة»§7 لترى هل تُكتشف الكلمة.\n- تأكد أن الكلمة ليست في القائمة البيضاء.\n- تأكد أن المطابقة الجزئية مفعّلة إن كانت الكلمة داخل كلمة أطول.\n\n§6§lالمشرف لا يستطيع فعل شيء:\n§7- افتح صلاحياته وتأكد أنها مفعّلة.\n- بعض الصفوف لا تظهر إلا لمن يملك صلاحيتها.\n\n§6§lالتحذيرات لا تُصفَّر:\n§7- راجع خيار تصفير التحذيرات، فإن كان مضبوطًا على «أبدًا» فلن تُصفَّر تلقائيًا."];

S.bAddOwner = ["+ Add owner", "+ إضافة أونر"];
S.ownerAdded = ["Owner added: ", "تمت إضافة أونر: "];
S.alreadyOwner = ["This player is already an owner.", "هذا اللاعب أونر بالفعل."];
S.dSetDur = ["How long should the mute last?", "كم مدة الكتم؟"];
S.bCustomDur = ["Custom duration", "مدة مخصصة"];
S.muteSet = ["{p} is muted for {t}.", "تم كتم {p} لمدة {t}."];
S.dupWarn = ["Two copies of Chat Filter are running in this world. Remove the extra one from the world's behaviour packs.", "هناك نسختان من Chat Filter تعملان في العالم. احذف النسخة الزائدة من الحزم السلوكية."];
S.bWordLog = ["Words log", "سجل الكلمات"];
S.dWordLog = ["The last 30 blocked messages: who wrote them, which word was caught, and when.", "آخر ٣٠ رسالة حُجبت: من كتبها، وأي كلمة اكتُشفت، ومتى."];
S.wordLogEmpty = ["Nothing blocked yet.", "لم تُحجب أي رسالة بعد."];
S.bCopyWords = ["Copy all words", "نسخ كل الكلمات"];
S.dCopyWords = ["Every blocked word on one line, separated by a comma. Select the text and copy it.", "كل الكلمات المحجوبة في سطر واحد بينها فاصلة. حدّد النص وانسخه."];
S.bToChat = ["Send to chat", "إرسال إلى الشات"];
S.bWhite = ["White List", "القائمة البيضاء"];
S.bAddWhite = ["+ Add to White List", "+ إضافة للقائمة البيضاء"];
S.bTest = ["Test a message", "تجربة رسالة"];
S.fldTest = ["Type a message", "اكتب رسالة"];
S.testHit = ["Caught by: {w}", "مسكتها: {w}"];
S.testNone = ["Nothing in the list catches that.", "مفيش حاجة في القائمة مسكتها."];
S.statHits = ["Caught {n} times", "مسكت {n} مرة"];
S.statLast = ["Last: {t}", "آخر مرة: {t}"];
S.statNever = ["Never caught", "ولا مرة مسكت"];
S.blockedToday = ["Blocked today: {n}", "اتحجب النهاردة: {n}"];
S.alreadyWhite = ["§cThat player is already on the list.", "§cاللاعب ده موجود في القائمة أصلاً."];
S.isMutedFirst = ["§cThat player is muted. Unmute them first.", "§cاللاعب ده مكتوم. افك الكتم عنه الأول."];
S.setSounds = ["Sounds: {v}", "الأصوات: {v}"];
S.dAdmin = ["Who can manage the filter, and what each one may do.", "مين يقدر يدير الفلتر، وكل واحد مسموح له بإيه."];
S.dWords = ["Words that get blocked in chat. Tap one to edit it.", "الكلمات اللي بتتحجب في الشات. دوس على واحدة تعدلها."];
S.dMutes = ["Everyone muted right now, with the time left.", "كل المكتومين دلوقتي والوقت الباقي."];
S.dWhite = ["Players the filter never catches.", "لاعبين الفلتر مش بيمسكهم أبداً."];
S.dInfo = ["Every player, with their warnings and mute state.", "كل اللاعبين، بتحذيراتهم وحالة الكتم."];
S.dSettings = ["How the filter behaves. Each row shows its current value.", "الفلتر شغال إزاي. كل صف بيوري قيمته الحالية."];
S.dLog = ["The last 100 actions, newest first.", "آخر 100 حركة، الأحدث الأول."];
S.wClearAll = ["This deletes all {n} words. It cannot be undone.", "ده هيمسح {n} كلمة كلهم. مفيش رجعة."];
S.wResetLog = ["This deletes the whole log. It cannot be undone.", "ده هيمسح السجل كله. مفيش رجعة."];
S.wRemoveWord = ["\"{w}\" will stop being blocked.", "\"{w}\" مش هتتحجب تاني."];
S.wRemoveAdmin = ["{n} loses the admin tag and cannot open the panel.", "{n} هيشيل تاجه ومش هيفتح البانل تاني."];
S.wSure = ["Are you sure?", "متأكد؟"];
S.bApplyAll = ["Apply matching to all", "تطبيق المطابقة على الكل"];
S.applyOn = ["Turn ON for all {n} words", "تفعيل للـ{n} كلمة كلهم"];
S.applyOff = ["Turn OFF for all {n} words", "إيقاف للـ{n} كلمة كلهم"];
S.applyDone = ["Updated {n} words.", "اتعدلوا {n} كلمة."];
S.noneOpt = ["none", "بدون"];
S.badDur = ["Invalid duration. Type a number then m, h or d, like 30m or 2h.", "المدة غلط. اكتب رقم وبعده m أو h أو d، زي 30m أو 2h."];
S.needTarget = ["§cPick a player from the list, or type a name.", "§cاختار لاعب من الليستة، أو اكتب اسم."];

function langOf(player) {
  CUR_PLAYER = player;
  const rec = prec(player.name);
  return rec.lang === "ar" ? 1 : 0;
}

function T(player, key) {
  CUR_PLAYER = player;
  const pair = S[key];
  if (!pair) return key;
  return pair[langOf(player)] || pair[0];
}

function fmt(tpl, map) {
  let out = String(tpl);
  for (const k in map) out = out.split("{" + k + "}").join(String(map[k]));
  return out;
}

/* ============ storage ============ */

/* ---- chunked storage ----
   One dynamic property holds at most 32 KB, and Arabic costs 2 bytes a
   character, so a big word list overflows and the write is dropped without a
   word. Every value is split across numbered chunks of at most 12 KB of
   UTF-8, with a count key, and every write is read back and compared before
   it counts as saved. */
const CHUNK_BYTES = 12000;
const MAX_WORD_LEN = 60;       /* a "word" longer than this is a paste, not a word */
const MAX_IMPORT = 500;        /* words taken from one paste */
const STORE_BUDGET = 400000;

function utf8len(s) {
  let n = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    n += c < 0x80 ? 1 : (c < 0x800 ? 2 : 3);
  }
  return n;
}

function splitChunks(s) {
  const out = [];
  let cur = "", bytes = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s.charAt(i);
    const c = s.charCodeAt(i);
    const b = c < 0x80 ? 1 : (c < 0x800 ? 2 : 3);
    if (bytes + b > CHUNK_BYTES) { out.push(cur); cur = ""; bytes = 0; }
    cur += ch;
    bytes += b;
  }
  if (cur) out.push(cur);
  return out;
}

/* Two copies live side by side. A save writes the copy that is not in use,
   reads it back, and only then flips the marker that says which one is live.
   An interruption in the middle leaves the previous copy intact. */
function chunkKeys(gen) {
  return gen === 2 ? { parts: "_q", count: "_qc" } : { parts: "_p", count: "_c" };
}

function activeGen(key) {
  try {
    const g = world.getDynamicProperty(key + "_g");
    if (g === 1 || g === 2) return g;
    return 1;                     /* written before the second copy existed */
  } catch (e) { return 1; }
}

function chunkCountGen(key, gen) {
  try {
    const n = world.getDynamicProperty(key + chunkKeys(gen).count);
    return (typeof n === "number" && n > 0) ? n : 0;
  } catch (e) { return 0; }
}

function chunkCount(key) { return chunkCountGen(key, activeGen(key)); }

function chunkReadGen(key, gen) {
  const n = chunkCountGen(key, gen);
  if (!n) return null;
  const k = chunkKeys(gen);
  let s = "";
  for (let i = 0; i < n; i++) {
    const part = world.getDynamicProperty(key + k.parts + i);
    if (typeof part !== "string") return null;
    s += part;
  }
  return s;
}

function chunkRead(key) { return chunkReadGen(key, activeGen(key)); }

function chunkWrite(key, s) {
  try {
    const parts = splitChunks(s);
    const cur = activeGen(key);
    const next = cur === 1 ? 2 : 1;
    const nk = chunkKeys(next);
    for (let i = 0; i < parts.length; i++) world.setDynamicProperty(key + nk.parts + i, parts[i]);
    world.setDynamicProperty(key + nk.count, parts.length);
    let back = "";
    for (let i = 0; i < parts.length; i++) {
      const part = world.getDynamicProperty(key + nk.parts + i);
      if (typeof part !== "string") return false;
      back += part;
    }
    if (back !== s) return false;
    world.setDynamicProperty(key + "_g", next);      /* the one step that counts */
    const ok = chunkKeys(cur);
    const oldN = chunkCountGen(key, cur);
    for (let i = 0; i < oldN; i++) world.setDynamicProperty(key + ok.parts + i, undefined);
    world.setDynamicProperty(key + ok.count, undefined);
    return true;
  } catch (e) { return false; }
}

/* Every failed write bumps a counter. Whoever notices first tells the player
   and marks it told, so one failure is reported once and a later successful
   write cannot swallow it. */
/* Keys whose last write did not land. A failure stays on the list until that
   same key is written successfully, so an unrelated successful write cannot
   hide it. */
const SAVE_DIRTY = {};
let SAVE_TOLD = false;
let QUIET_SAVE = false;

/* Background work (the tag watcher, the mute sweep) writes on its own. If the
   world storage is full those writes fail too, but the player hears about the
   save they asked for, not about every sweep. */
function quiet(fn) {
  const was = QUIET_SAVE;
  QUIET_SAVE = true;
  try { fn(); } finally { QUIET_SAVE = was; }
}

function dirtyKeys() { return Object.keys(SAVE_DIRTY).length; }

function reportSaveFail(player) {
  if (!player || !dirtyKeys() || SAVE_TOLD) return;
  SAVE_TOLD = true;
  say(player, T(player, "saveFail"));
}

function jget(key, fallback) {
  try {
    const chunked = chunkRead(key);
    if (chunked !== null) return JSON.parse(chunked);
    const raw = world.getDynamicProperty(key);
    if (typeof raw === "string") return JSON.parse(raw);
  } catch (e) {}
  return fallback;
}

function jset(key, val) {
  let json;
  try { json = JSON.stringify(val); } catch (e) { if (!QUIET_SAVE) SAVE_DIRTY[key] = true; return false; }
  if (typeof json !== "string") { if (!QUIET_SAVE) SAVE_DIRTY[key] = true; return false; }
  if (utf8len(json) > STORE_BUDGET) { if (!QUIET_SAVE) SAVE_DIRTY[key] = true; return false; }
  const ok = chunkWrite(key, json);
  if (ok) {
    try { world.setDynamicProperty(key, undefined); } catch (e) {}
    delete SAVE_DIRTY[key];
    if (!dirtyKeys()) SAVE_TOLD = false;   /* clean again, so the next failure is news */
  } else if (!QUIET_SAVE) {
    SAVE_DIRTY[key] = true;
  }
  return ok;
}

/* Read once, keep in memory, write straight through.
   Stops every UI line re-parsing the whole store. */
const JCACHE = {};

function jgetc(key, fallback) {
  if (Object.prototype.hasOwnProperty.call(JCACHE, key)) return JCACHE[key];
  const v = jget(key, fallback);
  JCACHE[key] = v;
  return v;
}

function jsets(key, val) {
  const ok = jset(key, val);
  /* A failed write leaves the last saved value in the cache, so the panel
     never shows something the world does not have. */
  if (ok) JCACHE[key] = val;
  else delete JCACHE[key];
  return ok;
}

function pad2(n) { return (n < 10 ? "0" : "") + n; }

function fmtTime(ms) {
  const d = new Date(ms);
  return pad2(d.getMonth() + 1) + "/" + pad2(d.getDate()) + " " + pad2(d.getHours()) + ":" + pad2(d.getMinutes());
}

const OLD_WARN_EN = "\u00a7c\u00a7l[Chat Filter] \u00a7eWarning {n} of {limit}. That message is not allowed.";
const OLD_WARN_AR = "\u00a7c\u00a7l[Chat Filter] \u00a7e\u062a\u062d\u0630\u064a\u0631 {n} \u0645\u0646 {limit}. \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u062f\u064a \u0645\u0634 \u0645\u0633\u0645\u0648\u062d\u0629.";

function settings() {
  const s = jgetc(K_SET, null);
  const out = Object.assign({}, DEF_SET, (s && typeof s === "object") ? s : {});
  if (out.colors && typeof out.colors === "object" && out.colors.danger === OLD_DANGER) {
    out.colors = Object.assign({}, out.colors, { danger: DEF_COLORS.danger });
  }
  if (out.warnAr === OLD_WARN_AR) out.warnAr = DEF_SET.warnAr;
  if (out.warnEn === OLD_WARN_EN) out.warnEn = DEF_SET.warnEn;
  return out;
}

function saveSettings(s, player) {
  const ok = jsets(K_SET, s);
  if (!ok) reportSaveFail(player);
  return ok;
}

const OLD_DANGER = "\u00a7f";

/* Colours are the player's own choice: their record wins, then the world
   default, then the built-in one. A screen builder sets CUR_PLAYER on entry,
   so a colour used inside a value does not have to carry the player too. */
let CUR_PLAYER = null;
const COLKEY = {};

function ownColors(player) {
  CUR_PLAYER = player;
  if (!player) return null;
  const all = allPlayers();
  const nk = pkey(player.name);
  let k = COLKEY[nk];
  if (!k || !all[k]) { k = keyFor(all, player.name, player.id); COLKEY[nk] = k; }
  const rec = all[k];
  return (rec && rec.col && typeof rec.col === "object") ? rec.col : null;
}

function col(key, player) {
  const st = settings();
  const table = (st.colors && typeof st.colors === "object") ? st.colors : {};
  const own = ownColors(player || CUR_PLAYER);
  const c = (own && own[key]) || table[key] || DEF_COLORS[key] || "\u00a7f";
  return c + BOLD;
}

function cval(key, text, player) {
  return col(key, player) + String(text);
}

function getWords() {
  const a = jgetc(K_WORDS, null);
  if (Array.isArray(a)) return a;
  const d = DEF_WORDS.map(function (w) { return { r: w.r, n: w.n, m: w.m }; });
  JCACHE[K_WORDS] = d;
  return d;
}

function saveWords(list) {
  const ok = jsets(K_WORDS, list);
  WORDS_VER++;                 /* the lookup is rebuilt on the next chat line */
  return ok;
}

/* One-time cleanup of the two sample words older builds shipped as defaults. */
const K_MIG_31213 = "cf_mig_31213";

function migrateWordsOnce() {
  try {
    if (world.getDynamicProperty(K_MIG_31213) === 1) return;
    const list = getWords();
    const drop = ["\u062a\u062c\u0631\u0628\u0647", "\u0627\u062e\u062a\u0628\u0627\u0631"];
    const kept = list.filter(function (w) { return !w || drop.indexOf(w.n) < 0; });
    if (kept.length !== list.length) saveWords(kept);
    world.setDynamicProperty(K_MIG_31213, 1);
  } catch (e) {}
}

function getAdmins() {
  const o = jgetc(K_ADMINS, null);
  if (o && typeof o === "object" && !Array.isArray(o)) return o;
  JCACHE[K_ADMINS] = {};
  return JCACHE[K_ADMINS];
}

function saveAdmins(o) { return jsets(K_ADMINS, o); }

function getLog() {
  const a = jget(K_LOG, null);
  return Array.isArray(a) ? a : [];
}

function addLog(by, act, target) {
  const l = getLog();
  l.unshift({ t: Date.now(), by: String(by), a: String(act), g: target ? String(target) : "" });
  if (l.length > LOG_MAX) l.length = LOG_MAX;
  jset(K_LOG, l);
}

const GRANT_TTL_MS = 48 * 60 * 60 * 1000;

function normGrants(a, key) {
  const out = [];
  let legacy = false;
  if (!Array.isArray(a)) return out;
  for (const e of a) {
    if (typeof e === "string") { out.push({ n: e, t: Date.now() }); legacy = true; }
    else if (e && typeof e === "object" && e.n) {
      if (!Number(e.t)) legacy = true;
      out.push({ n: String(e.n), t: Number(e.t) || Date.now() });
    }
  }
  /* A grant stored by an older build as a bare name used to be re-stamped
     with "now" on every read, so it never expired. Write the converted form
     back once, and its clock starts here. */
  if (legacy && key) jsets(key, out);
  return out;
}

function getGrant() {
  return normGrants(jget(K_GRANT, null), K_GRANT);
}

function getOwnerGrant() {
  return normGrants(jget(K_OWNERGRANT, null), K_OWNERGRANT);
}

function getRevoke() {
  const a = jget(K_REVOKE, null);
  return Array.isArray(a) ? a : [];
}

function pkey(name) { return String(name).toLowerCase(); }

function getOwners() {
  const a = jgetc(K_OWNERS, null);
  return Array.isArray(a) ? a : [];
}

function rememberOwner(p) {
  try {
    if (!p) return;
    const a = getOwners().slice();
    for (let i = 0; i < a.length; i++) {
      const e = a[i];
      if (!e) continue;
      if (p.id && e.i === p.id) {
        if (e.n !== String(p.name)) { a[i] = { i: e.i, n: String(p.name) }; jsets(K_OWNERS, a); }
        return;
      }
      if (pkey(e.n || "") === pkey(p.name)) return;
    }
    a.push({ i: p.id, n: String(p.name) });
    while (a.length > 20) a.shift();
    jsets(K_OWNERS, a);
  } catch (e) {}
}

/* true when the target is a moderator, online or not */
function isAdminTarget(name, id) {
  const p = findOnlineByName(name);
  if (p && roleOf(p) === "admin") return true;
  const all = getAdmins();
  if (id && all[id]) return true;
  if (all[pkey(name)]) return true;
  for (const k in all) {
    const r = all[k];
    if (r && pkey(r.name || "") === pkey(name)) return true;
  }
  return false;
}

/* true when the target is an owner, online or not */
function isOwnerTarget(name, id) {
  const p = findOnlineByName(name);
  /* An online player is judged by the tag they carry right now. The stored
     owners list is only a cache for people who are offline; trusting it for
     someone standing in front of us is what made a moderator report as an
     owner after they had lost the tag. */
  if (p) {
    if (roleOf(p) === "owner") { rememberOwner(p); return true; }
    return false;
  }
  for (const e of getOwners()) {
    if (!e) continue;
    if (id && e.i && e.i === id) return true;
    if (pkey(e.n || "") === pkey(name)) return true;
  }
  return false;
}

function cleanName(name) {
  let t = String(name === undefined || name === null ? "" : name).trim();
  t = t.replace(/^["'\u201c\u201d\u2018\u2019]+/, "");
  t = t.replace(/["'\u201c\u201d\u2018\u2019]+$/, "");
  return t.trim();
}

function allPlayers() {
  const o = jgetc(K_PLAYERS, null);
  if (o && typeof o === "object" && !Array.isArray(o)) return o;
  JCACHE[K_PLAYERS] = {};
  return JCACHE[K_PLAYERS];
}

function savePlayers(o) { return jsets(K_PLAYERS, o); }

/* A record follows the player's Xbox id when we know it, so a name change
   keeps the mute and the warnings. Falls back to the name when offline. */
function keyFor(all, name, id) {
  if (id) {
    for (const k in all) { const r = all[k]; if (r && r.i && r.i === id) return k; }
  }
  const nk = pkey(name);
  const direct = all[nk];
  if (direct && typeof direct === "object") {
    if (!id || !direct.i || direct.i === id) return nk;
    return id;                 /* that name already belongs to another account */
  }
  for (const k in all) {
    const r = all[k];
    if (!r || typeof r !== "object") continue;
    if (pkey(r.n || "") !== nk) continue;
    if (id && r.i && r.i !== id) continue;
    return k;
  }
  return nk;
}

function prec(name, id) {
  const all = allPlayers();
  const k = keyFor(all, name, id);
  let rec = all[k];
  let changed = false;
  if (!rec || typeof rec !== "object") {
    rec = { n: String(name), s: 0, lw: 0, mu: 0, mb: "", mt: 0, mr: "", mc: 0, lang: "" };
    all[k] = rec;
    changed = true;
  }
  if (id && rec.i !== id) { rec.i = id; changed = true; }
  if (rec.n !== String(name)) { rec.n = String(name); changed = true; }
  if (changed) savePlayers(all);
  return rec;
}

function wrec(name, patch, id) {
  const all = allPlayers();
  const k = keyFor(all, name, id);
  const rec = all[k] || { n: String(name), s: 0, lw: 0, mu: 0, mb: "", mt: 0, mr: "", mc: 0, lang: "" };
  for (const f in patch) rec[f] = patch[f];
  rec.n = String(name);
  if (id) rec.i = id;
  all[k] = rec;
  savePlayers(all);
  return rec;
}

/* ============ roles and perms ============ */

function roleOf(player) {
  CUR_PLAYER = player;
  try { if (player.hasTag("owner")) return "owner"; } catch (e) {}
  try { if (player.hasTag("admin")) return "admin"; } catch (e) {}
  return "none";
}

function adminRec(name, id) {
  const all = getAdmins();
  let rec = all[id || pkey(name)];
  let changed = false;
  if ((!rec || typeof rec !== "object") && id) {
    const nk = pkey(name);
    const old = all[nk];
    if (old && typeof old === "object" && (!old.id || old.id === id)) {
      rec = old;
      delete all[nk];
      all[id] = rec;
      changed = true;
    }
  }
  if (!rec || typeof rec !== "object") {
    rec = { name: String(name), perms: Object.assign({}, DEF_PERMS) };
    all[id || pkey(name)] = rec;
    changed = true;
  } else if (rec.name !== String(name)) {
    rec.name = String(name);
    changed = true;
  }
  if (id && rec.id !== id) { rec.id = id; changed = true; }
  if (changed) saveAdmins(all);
  return rec;
}

function permsOf(player) {
  CUR_PLAYER = player;
  const role = roleOf(player);
  if (role === "owner") {
    const p = {};
    for (const it of PERMS) p[it.key] = true;
    return p;
  }
  if (role === "admin") return Object.assign({}, DEF_PERMS, adminRec(player.name, player.id).perms || {});
  return null;
}

function can(player, key) {
  CUR_PLAYER = player;
  const p = permsOf(player);
  return !!(p && p[key]);
}

function permLine(player, it, on) {
  CUR_PLAYER = player;
  const name = langOf(player) === 1 ? it.ar : it.en;
  return (on ? "\u00a7a\u2714 " : "\u00a7c\u2718 ") + WHITE + name + "\n";
}

function permSummary(player, id, name) {
  CUR_PLAYER = player;
  const all = getAdmins();
  const rec = all[id] || all[pkey(name)];
  const p = Object.assign({}, DEF_PERMS, (rec && rec.perms) || {});
  const on = [];
  for (const it of PERMS) if (p[it.key]) on.push(langOf(player) === 1 ? it.ar : it.en);
  return on.length ? on.join(", ") : T(player, "permNone");
}

/* ============ words ============ */

function clean(text) {
  let s = String(text).toLowerCase();
  s = s.replace(/[\u0640\u064B-\u065F\u0670\u06D6-\u06ED]/g, "");
  s = s.replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627");
  s = s.replace(/[\u0629\u06C1\u06BE]/g, "\u0647");
  s = s.replace(/[\u0649\u06CC\u06D2]/g, "\u064a");
  s = s.replace(/\u06A9/g, "\u0643");
  s = s.replace(/[\u0660-\u0669]/g, function (d) {
    return String.fromCharCode(d.charCodeAt(0) - 0x0660 + 48);
  });
  s = s.replace(/[\u06F0-\u06F9]/g, function (d) {
    return String.fromCharCode(d.charCodeAt(0) - 0x06F0 + 48);
  });
  /* A separator between two parts of a word is a space, not nothing:
     "bad-word" must not turn into "badword". */
  s = s.replace(/[_\-.\*~+=/\\|:;,!?"'\u2013\u2014\u00b7\u2022]+/g, " ");
  /* letters from other alphabets that look like ours */
  s = s.replace(/\u0430/g, "a").replace(/\u0435/g, "e").replace(/\u043e/g, "o")
       .replace(/\u0440/g, "p").replace(/\u0441/g, "c").replace(/\u0443/g, "y")
       .replace(/\u0445/g, "x").replace(/\u0456/g, "i").replace(/\u0455/g, "s")
       .replace(/\u0501/g, "d").replace(/\u04bb/g, "h").replace(/\u0458/g, "j");
  s = s.replace(/[^\u0621-\u064Aa-z0-9\s]/g, "");
  /* three or more of the same letter is a stall, not a word */
  s = s.replace(/([a-z\u0621-\u064A])\1{2,}/g, "$1");
  s = s.replace(/\s+/g, " ").trim();
  return s;
}

function squash(text) {
  return String(text || "").replace(/\s+/g, "");
}

/* A run of single-character words, like "ك ل ب", is the same word written with
   gaps. Returns true when such a run contains the blocked word. */
function spacedHit(cleaned, wordSquashed) {
  if (!wordSquashed) return false;
  const toks = cleaned.split(" ");
  let run = "";
  for (let i = 0; i < toks.length; i++) {
    if (toks[i].length === 1) { run += toks[i]; continue; }
    if (run && run.indexOf(wordSquashed) >= 0) return true;
    run = "";
  }
  return run.length > 0 && run.indexOf(wordSquashed) >= 0;
}

function partHit(cleaned, part, partial) {
  if (!part) return false;
  if (partial) {
    if (cleaned.indexOf(part) >= 0) return true;
  } else {
    const toks = cleaned.split(" ");
    for (let i = 0; i < toks.length; i++) if (toks[i] === part) return true;
  }
  return spacedHit(cleaned, part);
}

/* An entry with spaces counts when any one of its words hits. */
function wordHit(cleaned, word) {
  if (!word || !word.n) return false;
  const partial = word.m === 1;
  const parts = String(word.n).split(" ");
  for (let i = 0; i < parts.length; i++) {
    if (partHit(cleaned, parts[i], partial)) return true;
  }
  return false;
}

/* The list is walked once per chat line, so it is prepared once per change:
   whole words go in a lookup, and only the words that need a substring or a
   split-letters search stay on a short list. */
let WORDS_VER = 0;
let HIT_INDEX = null;

function hitIndex() {
  if (HIT_INDEX && HIT_INDEX.ver === WORDS_VER) return HIT_INDEX;
  const list = getWords();
  const byToken = {};
  const loose = [];
  for (const w of list) {
    if (!w || !w.n) continue;
    const parts = String(w.n).split(" ").filter(Boolean);
    if (!parts.length) continue;
    const partial = w.m === 1;
    if (!partial && parts.length === 1) {
      if (!byToken[parts[0]]) byToken[parts[0]] = w;
      continue;
    }
    loose.push({ w: w, parts: parts, partial: partial });
  }
  HIT_INDEX = { ver: WORDS_VER, byToken: byToken, loose: loose, count: list.length };
  return HIT_INDEX;
}

/* Every distinct blocked word in the message, in the order they appear. The
   filter acts on the one with the lowest number, so it needs them all, not
   just the first. The matching rules are the same ones a single hit used. */
function findAll(cleaned) {
  const idx = hitIndex();
  const out = [];
  const seen = {};
  const add = function (w) {
    if (!w || !w.n || seen[w.n]) return;
    seen[w.n] = true;
    out.push(w);
  };
  if (!idx.count) return out;
  const toks = String(cleaned).split(" ");
  for (let i = 0; i < toks.length; i++) add(idx.byToken[toks[i]]);
  const have = {};
  let squashed = "";
  for (let i = 0; i < toks.length; i++) {
    have[toks[i]] = true;
    if (toks[i].length === 1) squashed += toks[i];
  }
  /* "ك ل ب": only worth a scan when the line really has lone letters */
  if (squashed) {
    const all = getWords();
    for (let i = 0; i < all.length; i++) {
      const w = all[i];
      if (!w || !w.n) continue;
      const parts = String(w.n).split(" ");
      for (let k = 0; k < parts.length; k++) {
        if (parts[k] && squashed.indexOf(parts[k]) >= 0) { add(w); break; }
      }
    }
  }
  for (let i = 0; i < idx.loose.length; i++) {
    const it = idx.loose[i];
    for (let j = 0; j < it.parts.length; j++) {
      const part = it.parts[j];
      if (!part) continue;
      if (it.partial) { if (cleaned.indexOf(part) >= 0) { add(it.w); break; } continue; }
      if (have[part]) { add(it.w); break; }
    }
  }
  return out;
}

/* The preview screen keeps the original single-match lookup, so it behaves
   exactly as it did before the filter started acting on every match. */

/* ============ duration ============ */

function parseDur(text) {
  const raw = String(text || "").trim().toLowerCase();
  if (!raw) return null;
  const m = raw.match(/^(\d+)\s*([mhd])?$/);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  if (!isFinite(n) || n <= 0) return null;
  const unit = m[2] || "m";
  if (unit === "m") return n;
  if (unit === "h") return n * 60;
  return n * 1440;
}

function durText(ms) {
  if (ms === -1) return "";
  let sec = Math.max(0, Math.ceil(ms / 1000));
  const d = Math.floor(sec / 86400); sec -= d * 86400;
  const h = Math.floor(sec / 3600); sec -= h * 3600;
  const mi = Math.floor(sec / 60);
  let out = "";
  if (d) out += d + "d ";
  if (h) out += h + "h ";
  if (mi || !out) out += mi + "m";
  return out.trim();
}

function resetDue(rec, set) {
  if (!set.resetMin || set.resetMin <= 0) return false;
  if (!rec.lw) return false;
  return (Date.now() - rec.lw) > set.resetMin * 60000;
}

function liveRec(name, id) {
  const set = settings();
  const rec = prec(name, id);
  if (resetDue(rec, set) && (rec.s || rec.mc)) return wrec(name, { s: 0, mc: 0, lw: 0 }, id);
  if (rec.mu > 0 && rec.mu <= Date.now()) return wrec(name, { mu: 0, mb: "", mt: 0, mr: "", me: 1 }, id);
  return rec;
}

function muteMinutesFor(rec) {
  const set = settings();
  const base = Math.max(1, set.muteMin);
  let min = base * Math.pow(2, Math.max(0, rec.mc || 0));
  if (min > MAX_MUTE_MIN) min = MAX_MUTE_MIN;
  return min;
}

function applyMute(targetName, minutes, by, reason, word, opts) {
  const tid = (function () { const t = findOnlineByName(targetName); return t ? t.id : null; })();
  /* A mute the filter gives out is not a permission act: it is the penalty
     every player agreed to. The exempt switch is what keeps an owner or a
     moderator out of it, so the automatic mute is not refused for them. */
  const auto = !!(opts && opts.auto);
  if (!auto && isOwnerTarget(targetName, tid)) return { err: "owner" };
  const actor = by ? findOnlineByName(String(by)) : null;
  const actorRole = actor ? roleOf(actor) : "none";
  if (!auto && actorRole !== "owner" && isAdminTarget(targetName, tid)) return { err: "admin" };
  const rec = liveRec(targetName, tid);
  let mu;
  let nextMc = rec.mc || 0;
  if (minutes === -1) {
    mu = -1;
  } else {
    let min = minutes;
    if (minutes === 0) { min = muteMinutesFor(rec); nextMc = nextMc + 1; }
    mu = Date.now() + min * 60000;
  }
  const hist = (Array.isArray(rec.h) ? rec.h.slice(0, HIST_MAX - 1) : []);
  hist.unshift({ t: Date.now(), a: minutes === -1 ? "perm" : "temp", b: String(by || ""), r: String(reason || "") });
  const patch = { mu: mu, mb: String(by || ""), mt: Date.now(), mr: String(reason || "").slice(0, 50), h: hist };
  if (minutes !== -1) patch.mc = nextMc;
  const out = wrec(targetName, patch, tid);
  if (isWhite(targetName, tid)) dropWhite(targetName, tid);
  const p = findOnlineByName(targetName);
  if (p) {
    const set = settings();
    const tpl = langOf(p) === 1 ? set.muteAr : set.muteEn;
    const label = mu === -1 ? T(p, "permanent") : durText(mu - Date.now());
    /* hideWord: the mute must not tell the player which word it was. */
    const hide = !!(opts && opts.hideWord);
    let text = fmt(tpl, { m: label, word: hide ? "" : String(word || "") });
    /* A custom mute text can place {word} itself. When it does not, and the
       mute came from the filter, the word still goes on its own line. */
    if (!hide && word && text.indexOf("{word}") < 0 && String(tpl).indexOf("{word}") < 0) {
      text = text + "\n" + "\u00a7c" + fmt(T(p, "muteWordLine"), { w: String(word) });
    }
    try { p.sendMessage(text); } catch (e) {}
    playSnd(p, "mute");
  }
  return out;
}

function clearMute(targetName, by) {
  const t = findOnlineByName(targetName);
  const tid = t ? t.id : null;
  const rec = liveRec(targetName, tid);
  const hist = (Array.isArray(rec.h) ? rec.h.slice(0, HIST_MAX - 1) : []);
  hist.unshift({ t: Date.now(), a: "unmute", b: String(by || ""), r: "" });
  return wrec(targetName, { mu: 0, s: 0, mc: 0, mb: "", mt: 0, mr: "", h: hist }, tid);
}

function findOnlineByName(name) {
  const want = String(name).toLowerCase();
  let all = [];
  try { all = world.getAllPlayers(); } catch (e) { return null; }
  for (const p of all) if (String(p.name).toLowerCase() === want) return p;
  return null;
}

function findOnlineById(id) {
  let all = [];
  try { all = world.getAllPlayers(); } catch (e) { return null; }
  for (const p of all) if (p.id === id) return p;
  return null;
}

function onlineList() {
  let all = [];
  try { all = world.getAllPlayers(); } catch (e) { all = []; }
  all.sort(function (a, b) {
    const x = String(a.name).toLowerCase();
    const y = String(b.name).toLowerCase();
    return x < y ? -1 : x > y ? 1 : 0;
  });
  return all;
}

function mutedList() {
  const all = allPlayers();
  const set = settings();
  const out = [];
  for (const k in all) {
    const r = all[k];
    if (!r || !r.mu) continue;
    if (r.mu > 0 && r.mu <= Date.now()) continue;
    out.push({ name: r.n, rec: r });
  }
  out.sort(function (a, b) {
    const x = String(a.name).toLowerCase();
    const y = String(b.name).toLowerCase();
    return x < y ? -1 : x > y ? 1 : 0;
  });
  return out;
}

function getWhite() {
  const o = jgetc(K_WHITE, null);
  if (o && typeof o === "object" && !Array.isArray(o)) return o;
  JCACHE[K_WHITE] = {};
  return JCACHE[K_WHITE];
}

/* ---- inactive player cleanup ---- */

function cleanDaysText(player, d) {
  CUR_PLAYER = player;
  const n = Number(d);
  if (!n || n <= 0) return T(player, "cleanNever");
  return fmt(T(player, "daysN"), { n: n });
}

function touchPlayer(name, id) {
  const all = allPlayers();
  const k = keyFor(all, name, id);
  const rec = all[k];
  if (!rec || typeof rec !== "object") return;
  rec.la = Date.now();
  savePlayers(all);
}

/* A record is disposable only when it holds nothing worth keeping. */
function disposableRec(rec, cut) {
  if (!rec || typeof rec !== "object") return false;
  if (rec.mu) return false;
  if (rec.s) return false;
  if (rec.mc) return false;
  if (Array.isArray(rec.h) && rec.h.length) return false;
  const la = Number(rec.la) || 0;
  if (!la) return false;              /* joined before this build: keep until they come back */
  return la < cut;
}

function protectedRec(rec) {
  const nk = pkey(rec.n || "");
  if (isWhite(rec.n, rec.i)) return true;
  const admins = getAdmins();
  for (const id in admins) {
    const a = admins[id];
    if (!a || typeof a !== "object") continue;
    if (a.name === rec.n) return true;
    if (rec.i && a.id === rec.i) return true;
    if (pkey(a.name || id) === nk) return true;
  }
  const owners = getOwners();
  for (const o of owners) {
    const on = (typeof o === "string") ? o : (o && (o.n || o.name) || "");
    if (on && pkey(on) === nk) return true;
  }
  return false;
}

function cleanCandidates() {
  const set = settings();
  const days = Number(set.cleanDays);
  if (!days || days <= 0) return [];
  const cut = Date.now() - days * 86400000;
  const all = allPlayers();
  const out = [];
  for (const k in all) {
    const rec = all[k];
    if (!disposableRec(rec, cut)) continue;
    if (protectedRec(rec)) continue;
    out.push(k);
  }
  return out;
}

function cleanupPlayers() {
  const keys = cleanCandidates();
  if (!keys.length) return 0;
  const all = allPlayers();
  for (const k of keys) delete all[k];
  savePlayers(all);
  addLog("system", "cleanup players", String(keys.length));
  return keys.length;
}

function saveWhite(o) { return jsets(K_WHITE, o); }

function isWhite(name, id) {
  const w = getWhite();
  if (id) { for (const k in w) { const r = w[k]; if (r && r.i === id) return true; } }
  const e = w[pkey(name)];
  if (!e) return false;
  if (!id || !e.i || e.i === id) return true;
  return false;
}

function addWhite(name) {
  const w = getWhite();
  const wp = findOnlineByName(name);
  const nk = pkey(name);
  let k = nk;
  if (wp && w[nk] && w[nk].i && w[nk].i !== wp.id) k = wp.id;
  w[k] = { n: String(name) };
  if (wp) w[k].i = wp.id;
  saveWhite(w);
}

function dropWhite(name, id) {
  const w = getWhite();
  delete w[pkey(name)];
  if (id) { for (const k in w) { const r = w[k]; if (r && r.i === id) delete w[k]; } }
  saveWhite(w);
}

function whiteList() {
  const w = getWhite();
  const out = [];
  for (const k in w) out.push({ name: w[k].n || k });
  out.sort(function (a, b) {
    const x = String(a.name).toLowerCase();
    const y = String(b.name).toLowerCase();
    return x < y ? -1 : x > y ? 1 : 0;
  });
  return out;
}

function todayKey() {
  const d = new Date();
  return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
}

function getStats() {
  const o = jget(K_STATS, null);
  if (o && typeof o === "object" && !Array.isArray(o)) return o;
  return { d: "", n: 0 };
}

function blockedToday() {
  const o = getStats();
  return o.d === todayKey() ? (o.n || 0) : 0;
}

function bumpBlocked() {
  const o = getStats();
  if (o.d !== todayKey()) { o.d = todayKey(); o.n = 0; }
  o.n = (o.n || 0) + 1;
  jset(K_STATS, o);
  return o.n;
}

function getBlockLog() {
  const a = jgetc(K_BLOCKLOG, null);
  return Array.isArray(a) ? a : [];
}

function pushBlockLog(name, word) {
  const a = getBlockLog();
  a.unshift({ t: Date.now(), p: String(name || ""), w: String(word || "") });
  while (a.length > BLOG_MAX) a.pop();
  jsets(K_BLOCKLOG, a);
}

/* ---- the number on a word ----
   One shared warning count per player. A word's number is the total that
   player's warnings must reach for this word to mute them; a word with no
   number follows the world setting. Zero is a real number, not "unset":
   it mutes on the first hit and says nothing about which word did it. */
const WORD_WARN_MAX = 50;

/* null when the word follows the world setting, else 0..WORD_WARN_MAX */
function wordWarnSet(w) {
  if (!w) return null;
  const v = w.w;
  if (typeof v !== "number" || !isFinite(v)) return null;
  const n = Math.floor(v);
  if (n < 0) return 0;
  return Math.min(WORD_WARN_MAX, n);
}

/* A word with no number follows the world setting, computed exactly the way
   3.4.1 computed it, including what happens when that setting is not a
   number. */
function wordThreshold(w, set) {
  const own = wordWarnSet(w);
  if (own === null) return Math.max(1, set.warnLimit);
  return own;
}

/* The word that decides the outcome: the lowest number in the message, and on
   a tie the one that came first. */
function pickWord(matches, set) {
  /* The lowest number among the matches decides, and a tie goes to the first
     one in the message. A value that is not a number, which only a corrupt
     world setting can produce, never decides a message that also holds a word
     with a real number: the lowest real number wins, and zero included. When
     no match carries a real number the first match decides and its value is
     used as it stands, which is what the add-on did before words had numbers. */
  if (!matches.length) return { word: null, threshold: 0 };
  let pick = null;
  let best = Infinity;
  for (const w of matches) {
    const t = wordThreshold(w, set);
    if (!isFinite(t)) continue;
    if (t < best) { best = t; pick = w; }
  }
  if (pick) return { word: pick, threshold: best };
  const first = matches[0];
  return { word: first, threshold: wordThreshold(first, set) };
}

/* Credits every word the message tripped, in a single write. */
function recordHits(matches) {
  const list = getWords();
  const want = {};
  for (const m of matches) if (m && m.n) want[m.n] = true;
  const now = Date.now();
  let n = 0;
  for (const w of list) {
    if (!w || !want[w.n]) continue;
    w.h = (w.h || 0) + 1;
    w.l = now;
    n++;
  }
  if (n) saveWords(list);
  return n;
}

function soundsOn(name) {
  const rec = prec(name);
  return rec.snd !== false;
}

function playSnd(player, key, pitch) {
  CUR_PLAYER = player;
  if (!player) return;
  try { if (!soundsOn(player.name)) return; } catch (e) { return; }
  try { player.playSound(SND[key], { volume: 1, pitch: pitch || 1 }); } catch (e) {}
}

function everyPlayer() {
  const all = allPlayers();
  const seen = {};
  const out = [];
  for (const k in all) {
    const r = all[k];
    const good = (r && typeof r === "object" && !Array.isArray(r));
    const nm = (good && r.n) ? String(r.n) : "";
    out.push({ name: nm || k, rec: good ? r : { n: "", s: 0, mu: 0 }, unknown: !nm });
    seen[k] = true;
  }
  for (const p of onlineList()) {
    if (!seen[pkey(p.name)]) out.push({ name: p.name, rec: prec(p.name) });
  }
  out.sort(function (a, b) {
    const x = String(a.name).toLowerCase();
    const y = String(b.name).toLowerCase();
    return x < y ? -1 : x > y ? 1 : 0;
  });
  return out;
}

/* ============ forms ============ */

const lastFormClose = {};
const formDepth = {};
const openChain = {};
const chainSince = {};
let CF_TICK = 0;
const tickWaiters = [];

/* Bedrock silently drops system.runTimeout callbacks that are scheduled from a
   form promise continuation, which left the screen dimmed with no buttons.
   Tick waits are driven from a runInterval instead so they always resolve, and
   only one form per player is ever shown at a time. */
system.runInterval(function () {
  CF_TICK++;
  if (!tickWaiters.length) return;
  for (let i = tickWaiters.length - 1; i >= 0; i--) {
    const w = tickWaiters[i];
    if (w.at <= CF_TICK) {
      tickWaiters.splice(i, 1);
      try { w.res(); } catch (e) {}
    }
  }
}, 1);

function waitTicks(n) {
  return new Promise(function (res) {
    if (!(n > 0)) { res(); return; }
    tickWaiters.push({ at: CF_TICK + n, res: res });
  });
}

const SETTLE_TICKS = 10;
const RETRY_TICKS = [4, 10, 20, 40, 60];
const CHAIN_RESET_MS = 60000;

/* A form can sit open while the owner takes a permission away. Every action
   that changes something asks again at the moment it runs, not when the
   screen was drawn. */
function permit(player, key) {
  if (can(player, key)) return true;
  playSnd(player, "fail");
  say(player, T(player, "noPerm"));
  return false;
}

function permitOwner(player) {
  if (roleOf(player) === "owner") return true;
  playSnd(player, "fail");
  say(player, T(player, "noPerm"));
  return false;
}

function open(form, player, tries) {
  reportSaveFail(player);
  const pid = player.id || player.name;
  const max = tries === undefined ? 5 : tries;
  const now = Date.now();
  if (chainSince[pid] && now - chainSince[pid] > CHAIN_RESET_MS) { openChain[pid] = null; }
  const prev = openChain[pid] || Promise.resolve();
  const run = function () {
    formDepth[pid] = (formDepth[pid] || 0) + 1;
    return openLoop(form, player, max, pid).then(function (r) {
      formDepth[pid] = Math.max(0, (formDepth[pid] || 1) - 1);
      return r;
    }, function (e) {
      formDepth[pid] = Math.max(0, (formDepth[pid] || 1) - 1);
      throw e;
    });
  };
  const next = prev.then(run, run);
  chainSince[pid] = now;
  openChain[pid] = next.then(function () { chainSince[pid] = 0; }, function () { chainSince[pid] = 0; });
  return next;
}

const SHOW_WATCH_TICKS = 900;

/* A form closed with the phone's back button can leave its promise pending
   forever. Watch it so the engine can recover instead of freezing. */
function showWatch(form, player, round) {
  const r = round || 0;
  return new Promise(function (resolve) {
    let done = false;
    waitTicks(SHOW_WATCH_TICKS).then(function () {
      if (done) return;
      done = true;
      /* Nobody answered. Either the player walked away, or the client dropped
         the show and the screen in front of them is bound to a dead promise,
         which is what a frozen panel feels like. Showing the same form again
         binds it to a live promise without changing what they see. */
      if (r < 2 && playerIsOnline(player)) { resolve(showWatch(form, player, r + 1)); return; }
      resolve({ canceled: true, __cfTimeout: true });
    });
    /* show() must be called from inside a system.run callback. Called from a
       promise continuation it runs outside the game tick, which is what makes
       a form come up blank and refuse to close on some devices. */
    system.run(function () {
      if (done) return;
      let p = null;
      try { p = form.show(player); } catch (e) { p = null; }
      if (!p || typeof p.then !== "function") {
        if (!done) { done = true; resolve({ canceled: true }); }
        return;
      }
      p.then(function (r) {
        if (done) return;
        done = true;
        resolve(r);
      }, function () {
        if (done) return;
        done = true;
        resolve({ canceled: true, __cfError: true });
      });
    });
  });
}

async function openLoop(form, player, max, pid) {
  let lastReason = "none";
  for (let i = 0; i <= max; i++) {
    if (lastFormClose[pid]) await waitTicks(SETTLE_TICKS);
    else await waitTicks(1);
    let r = null;
    let threw = false;
    let errText = "";
    const shownAt = Date.now();
    try { r = await showWatch(form, player); } catch (e) { threw = true; errText = String(e && e.message ? e.message : e); }
    lastFormClose[pid] = Date.now();
    if (r && r.__cfTimeout) {
      try { player.sendMessage(RED + T(player, "panelStuck")); } catch (e) {}
      formDepth[pid] = 0;
      openChain[pid] = null;
      chainSince[pid] = 0;
      lastFormClose[pid] = 0;
      return { canceled: true };
    }
    if (!threw && r && !r.canceled) return r;
    if (!threw && r) {
      const reason = String(r.cancelationReason === undefined ? "" : r.cancelationReason);
      lastReason = reason || lastReason;
      /* A screen that closes again within a third of a second was not closed by
         the player; the tap that dismissed the previous screen landed on it.
         Treat that as a glitch and show it again. */
      if (reason !== "UserBusy" && Date.now() - shownAt > 350) return r;
    } else {
      lastReason = errText || lastReason;
    }
    if (i < max) await waitTicks(RETRY_TICKS[Math.min(i, RETRY_TICKS.length - 1)]);
  }
  try { player.sendMessage(RED + T(player, "panelBusy") + GRAY + " (" + lastReason + ")"); } catch (e) {}
  return { canceled: true };
}

function playerIsOnline(player) {
  CUR_PLAYER = player;
  try {
    const all = world.getAllPlayers();
    for (const p of all) if ((p.id && p.id === player.id) || p.name === player.name) return true;
    return false;
  } catch (e) { return false; }
}

function muteErrText(player, res) {
  CUR_PLAYER = player;
  if (res && res.err === "admin") return T(player, "noMuteAdmin");
  if (res && res.err === "owner") return T(player, "noMuteOwner");
  return T(player, "noMuteTarget");
}

function say(player, text) {
  CUR_PLAYER = player;
  try { player.sendMessage(text); } catch (e) {}
}

function btn(label, icon, style) {
  return (style || PLAIN) + label;
}

/* ============ main panel ============ */

function openMain(player) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") { say(player, T(player, "noTag")); return; }
  const f = new ActionFormData();
  f.title(T(player, "panelTitle"));
  f.body(GRAY + T(player, "roleLbl") + ": " + cval("num", roleOf(player)) +
         "\n" + GRAY + T(player, "wordsLbl") + ": " + cval("num", getWords().length) +
         "\n" + GRAY + fmt(T(player, "blockedToday"), { n: cval("num", blockedToday()) }) +
         "\n" + GRAY + "v" + CF_VERSION);
  f.button(btn(T(player, "bAdmin")), ICON.admin);
  f.button(btn(T(player, "bWords")), ICON.words);
  f.button(btn(T(player, "bMutes")), ICON.mute);
  f.button(btn(T(player, "bWhite")), ICON.white);
  f.button(btn(T(player, "bInfo")), ICON.info);
  f.button(btn(T(player, "bSettings")), ICON.settings);
  f.button(btn(T(player, "bLog")), ICON.log);
  f.button(btn(T(player, "bHelp")), ICON.help);
  f.button(col("danger", player) + T(player, "bClosePanel"), ICON.cancel);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const i = r.selection;
    if (i === 0) openAdminList(player);
    else if (i === 1) openWords(player);
    else if (i === 2) openMuteList(player);
    else if (i === 3) openWhite(player);
    else if (i === 4) openInfo(player);
    else if (i === 5) openSettings(player);
    else if (i === 6) openLog(player, 0);
    else if (i === 7) openHelp(player);
    else if (i === 8) { playSnd(player, "ok"); return; }
  });
}

/* One entry per release, newest first. The "What's new" page is built from it,
   so a release only has to add its entry here. */
const CHANGELOG = [
  {
    v: "3.5.0",
    en: "- Every blocked word can carry its own warning count: §bMutes at: N§7, §bDefault (world setting)§7, or §bInstant mute§7. A word mutes the player once their warnings reach its number.\n- One message now counts once: the filter looks at every blocked word in it, acts on the lowest number among them, and a tie goes to the first word in the message.\n- Zero mutes on the first message, sends no warning line, and never tells the player which word it was; the word stays in the moderator log.\n- A new permission for changing the number of a word, and §bReset word warning counts§7 in Settings puts every word back on the world setting.\n- §bGrouped notifications§7 in Personal settings send one message for a group of blocks instead of one for each.\n- §bTest a message§7 now names the word the filter would act on.\n- Fixed: lookalike letters are now recognised in blocked words.",
    ar: "- صار لكل كلمة محجوبة عدد تحذيرات خاص بها يظهر في خياراتها، ويكتم اللاعب عندما تبلغ تحذيراته ذلك العدد. ويمكن تركه على §b«افتراضي»§7 فيتبع إعداد المود، أو ضبطه على §b«كتم فوري»§7.\n- صارت الرسالة الواحدة تُحسب مرة واحدة: ينظر الفلتر في كل كلماتها المحجوبة، ويحكم بأقل رقم فيها، وعند التساوي تُحسب الكلمة الأولى في الرسالة.\n- الصفر يكتم من أول رسالة، ولا يُرسل تحذيرًا، ولا يبيّن للاعب الكلمة التي كُتم بسببها، وتبقى الكلمة في سجل المشرفين.\n- صلاحية جديدة لتغيير رقم الكلمة، وزر في الإعدادات يعيد كل كلمة مخصصة إلى الافتراضي.\n- §b«التنبيهات المجمّعة»§7 في الإعدادات الشخصية ترسل رسالة واحدة عن مجموعة من الحجبات بدل رسالة لكل حجب.\n- صارت شاشة تجربة الرسالة تعرض الكلمة التي سيطبّق عليها الفلتر الإجراء.\n- إصلاح التعرّف على الحروف المتشابهة في الكلمات المحجوبة."
  },
  {
    v: "3.4.1",
    en: "- The Select button has its own icon now: two boxes with a tick and one empty box, instead of sharing the list icon with Apply matching.",
    ar: "- صار لزر «تحديد» أيقونته الخاصة: صندوقان عليهما علامة صح وصندوق فارغ، بدل أن يتشارك أيقونة القائمة مع «تطبيق المطابقة».\n- أضيف البحث إلى قوائم المشرفين والمكتومين والقائمة البيضاء، كما هو في قائمتي الكلمات واللاعبين.\n- صار كل حذف جماعي يطلب تأكيدًا أولًا: تعرض الشاشة عدد من اخترتهم وأسماءهم قبل التنفيذ.\n- بعد كل تنفيذ جماعي تصلك رسالة تبين من شملهم التعديل.\n- أعيدت كتابة صفحات «مساعدة» كلها بالعربية الفصحى، بصياغة أكثر رسمية ووضوحًا، وبألوان: العناوين ذهبية، وأسماء الأزرار زرقاء، والتحذيرات حمراء داكنة، والأرقام خضراء."
  },
  {
    v: "3.4.0",
    en: "- Icons: buttons that were showing icons that did not match their job now have ones that say what they do: Test a message is a play button, + Add owner is a crown, Clear warnings is a bell with a reset arrow, and Select and Apply matching to all are a list with a tick.\n- A Select button on the words, admin, mute, white and player lists: it opens a switch beside every name, so you tick the ones you want and act once instead of opening each name. Removing moderators shows you the names and asks first.",
    ar: "- الأيقونات: الأزرار التي كانت تحمل أيقونات لا تناسب عملها صار لكل زر أيقونة تصف وظيفته: «تجربة رسالة» زر تشغيل، و«+ إضافة أونر» تاج، و«تصفير التحذيرات» جرس معه سهم إعادة، و«تحديد» و«تطبيق المطابقة على الكل» قائمة عليها علامة صح.\n- زر «تحديد» في قوائم الكلمات والمشرفين والمكتومين والقائمة البيضاء وبيانات اللاعبين: يفتح مفتاحًا بجانب كل اسم، فتحدد ما تريده وتنفذ مرة واحدة بدل الدخول على كل اسم. وحذف المشرفين يعرض الأسماء ويطلب تأكيدًا قبل التنفيذ."
  },
  {
    v: "3.3.6",
    en: "- The panel-ready line now says why the filter would skip you: the filter is off, you are on the white list, or staff are exempt.\n- The panel waits longer before it calls itself busy, so the false \"panel is busy\" line is much rarer.",
    ar: "- صارت رسالة جاهزية اللوحة تبين سبب تخطي الفلتر لك: الفلتر مغلق، أو أنت في القائمة البيضاء، أو أن الإدارة مستثناة.\n- صارت اللوحة تنتظر مدة أطول قبل أن تصف نفسها بالمشغولة، فقلّت رسالة «اللوحة مشغولة» الخاطئة كثيرًا."
  },
  {
    v: "3.3.5",
    en: "- Fixed: a permission taken away while a screen was open still let the action run. Every action now asks again when it runs.\n- Added a separate permission for wiping a player's data; clearing the word list no longer grants it.\n- Fixed: removing an offline admin left its pending grant, so the tag came back on join.\n- The mute message now names the blocked word, and the auto mute reaches owners and moderators like anyone else.\n- Fixed: a mute that ran out left its details behind and never said it was over.\n- Saving writes a second copy and only switches to it after reading it back, so an interruption cannot lose the list.\n- Fixed: a successful log write could hide a failed word save.\n- The filter sees lookalike letters, split words and stalled letters, and a word list of a thousand still answers instantly.\n- !cf mute uses the configured duration instead of the escalation ladder.",
    ar: "- إصلاح: صلاحية تُسحب أثناء فتح الشاشة كان التنفيذ يستمر بعدها. الآن تتحقق كل عملية لحظة تنفيذها.\n- صلاحية جديدة لمسح بيانات اللاعب، وتفريغ الكلمات لم يعد يفتحها.\n- إصلاح: إزالة مشرف غير متصل كانت تترك المنحة، فتعود رتبته عند الدخول.\n- رسالة الكتم صارت تبين الكلمة المحجوبة، والكتم التلقائي صار يصل إلى المالك والمشرفين كأي لاعب.\n- إصلاح: الكتم المنتهي كان يترك بياناته ولم يكن يعلن انتهاءه.\n- الحفظ يكتب نسخة ثانية ولا ينتقل إليها إلا بعد قراءتها، فلا يفقد أي انقطاع القائمة.\n- إصلاح: نجاح كتابة السجل كان يخفي فشل حفظ الكلمات.\n- الفلتر يرى الحروف المتشابهة والكلمات المفصولة والحروف المكررة، وقائمة ألف كلمة ترد فورًا.\n- الأمر !cf mute يستخدم المدة المحددة في الإعدادات بدل التصعيد."
  },
  {
    v: "3.3.0",
    en: "- Added this page: every change, one entry per release.\n- Added personal settings: language, sounds, colours and notifications are now each player's own, and the panel colour no longer changes for everyone.\n- Added search to the words list and the player list.\n- Added !cf panel, !cf export and !cf import.\n- Added automatic cleanup of players who have not been seen for a while, with its length in Settings.\n- Added a message when a mute runs out.\n- Changed how everything is saved, so thousands of words no longer overflow and disappear. If a save fails you are told instead of losing it silently.\n- Changed the copy words screen into one field you can select and copy, a hundred words at a time.\n- Fixed: warnings never reached a mute. The count was wiped before the mute was tried, so it restarted at zero.\n- Fixed: muting a moderator said you cannot mute the owner.\n- Fixed: a moderator could put himself on the white list and then say anything.\n- Fixed: the panel could freeze with no way out but the phone back button.",
    ar: "- أضيفت هذه الصفحة: كل تعديل في سطر واحد لكل إصدار.\n- أضيفت إعدادات شخصية: اللغة والأصوات والألوان والإشعارات صارت لكل لاعب، ولون اللوحة لم يعد يتغير عند الجميع.\n- أضيف البحث في قائمة الكلمات وقائمة اللاعبين.\n- أضيفت الأوامر !cf panel و!cf export و!cf import.\n- أضيف الحذف التلقائي للاعبين الذين لم يُروا منذ مدة، ومدته في الإعدادات.\n- أضيفت رسالة عند انتهاء الكتم.\n- تغيرت طريقة الحفظ، فلم تعد آلاف الكلمات تفيض وتضيع، وإن فشل الحفظ أُخبرت بدل أن يضيع صامتًا.\n- تحولت شاشة نسخ الكلمات إلى خانة واحدة يمكن تحديدها ونسخها، مئة كلمة في المرة.\n- إصلاح: التحذيرات لم تكن تصل إلى الكتم، لأن العداد كان يُفرَّغ قبل محاولة الكتم فيعود إلى صفر.\n- إصلاح: كتم مشرف كان يقول إنك لا تستطيع كتم المالك.\n- إصلاح: كان المشرف يستطيع إضافة نفسه إلى القائمة البيضاء ثم يقول ما يريد.\n- إصلاح: كانت اللوحة قد تعلق ولا مخرج منها إلا زر الرجوع في الهاتف."
  }
];

function changelogText(lang) {
  const out = [];
  for (const e of CHANGELOG) {
    out.push("§6§l" + e.v + "§r\n§7" + (lang === 1 ? e.ar : e.en));
  }
  return out.join("\n\n");
}

S.h12 = [changelogText(0), changelogText(1)];
S.t12 = ["What's new", "ما الجديد"];

const HELP_TOPICS = [
  { lbl: "t12", body: "h12" },
  { lbl: "t1", body: "h1" },
  { lbl: "t2", body: "h2" },
  { lbl: "t3", body: "h3" },
  { lbl: "t4", body: "h4" },
  { lbl: "t5", body: "h5" },
  { lbl: "t6", body: "h6" },
  { lbl: "t7", body: "h7" },
  { lbl: "t8", body: "h8" },
  { lbl: "t9", body: "h9" },
  { lbl: "t10", body: "h10" },
  { lbl: "t11", body: "h11" }
];

function openHelp(player) {
  CUR_PLAYER = player;
  const f = new ActionFormData();
  f.title(T(player, "helpTitle"));
  f.body("\u00a7f\u00a7l" + T(player, "helpPick"));
  for (const t of HELP_TOPICS) f.button(BLACK + T(player, t.lbl), ICON.help);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (r.selection >= HELP_TOPICS.length) { openMain(player); return; }
    openHelpTopic(player, HELP_TOPICS[r.selection]);
  });
}

function openHelpTopic(player, topic) {
  CUR_PLAYER = player;
  const f = new ActionFormData();
  f.title(T(player, topic.lbl));
  f.body("\u00a7f\u00a7l" + T(player, topic.body));
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function () { openHelp(player); });
}

/* ============ permissions form ============ */

function permsForm(player, title, cur, submitLabel, names, withName) {
  CUR_PLAYER = player;
  const f = new ModalFormData();
  f.title(title);
  if (names && names.length) {
    f.dropdown(WHITE + T(player, "fldOnline"), names, { defaultValueIndex: 0 });
  }
  if (withName) f.textField(WHITE + T(player, "fldName"), "");
  let labeled = false;
  try {
    if (typeof f.label === "function") { f.label(GRAY + T(player, "chatPerms")); labeled = true; }
  } catch (e) { labeled = false; }
  let group = "chat";
  for (const it of PERMS) {
    if (it.g !== group) {
      group = it.g;
      if (labeled) {
        try { f.label(GRAY + T(player, "setPerms")); } catch (e) { labeled = false; }
      }
    }
    let name = langOf(player) === 1 ? it.ar : it.en;
    if (!labeled) {
      const g = it.g === "chat" ? T(player, "chatPerms") : T(player, "setPerms");
      name = "[" + g + "] " + name;
    }
    f.toggle(WHITE + name, { defaultValue: !!cur[it.key] });
  }
  f.submitButton(PLAIN + submitLabel);
  return f;
}

function readPerms(r) {
  const vals = (r.formValues || []).filter(function (v) { return typeof v === "boolean"; });
  const out = {};
  for (let i = 0; i < PERMS.length; i++) out[PERMS[i].key] = !!vals[i];
  return out;
}

/* ============ admin list ============ */

function adminEntries() {
  const seen = {};
  const out = [];
  for (const p of onlineList()) {
    if (roleOf(p) === "admin") { out.push({ name: p.name, id: p.id }); seen[pkey(p.name)] = true; }
  }
  const all = getAdmins();
  for (const id in all) {
    const nm = all[id].name || id;
    if (!seen[pkey(nm)]) { out.push({ name: nm, id: id }); seen[pkey(nm)] = true; }
  }
  out.sort(function (a, b) {
    const x = String(a.name).toLowerCase();
    const y = String(b.name).toLowerCase();
    return x < y ? -1 : x > y ? 1 : 0;
  });
  return out;
}

function mark(name) {
  const on = !!findOnlineByName(name);
  return (on ? "\u00a7a\u25cf " : "\u00a78\u25cf ") + PLAIN + name;
}

function openAdminList(player) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") return;
  const role = roleOf(player);
  const qa = getSearch(player, "admins");
  const allA = adminEntries();
  const order = qa ? allA.filter(function (e) { return clean(e.name).indexOf(clean(qa)) >= 0; }) : allA;
  const f = new ActionFormData();
  f.title(T(player, "bAdmin"));
  f.body(GRAY + T(player, "dAdmin") + "\n\n" + GRAY + (order.length ? T(player, "pickAdmin") : T(player, "noAdmins")) +
         (qa ? "\n" + GRAY + fmt(T(player, "searchActive"), { q: qa }) : ""));
  for (const e of order) f.button(mark(e.name), ICON.admin);
  let iAdd = -1;
  let iOwner = -1;
  let n = order.length;
  if (role === "owner") { iAdd = n; n++; f.button(col("add", player) + T(player, "bAddAdmin"), ICON.plus); }
  if (role === "owner") { iOwner = n; n++; f.button(col("add", player) + T(player, "bAddOwner"), ICON.crown); }
  let iSel = -1;
  if (role === "owner" && order.length) { iSel = n; n++; f.button(col("danger", player) + T(player, "bSelect"), ICON.checkAll); }
  let iSearchA = -1;
  if (allA.length) { iSearchA = n; n++; f.button(PLAIN + T(player, qa ? "bClearSearch" : "bSearch"), ICON.search); }
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const sel = r.selection;
    if (sel < order.length) { openAdminActions(player, order[sel]); return; }
    if (sel === iAdd) { openAddAdmin(player); return; }
    if (sel === iOwner) { openAddOwner(player); return; }
    if (sel === iSel) { openAdminSelect(player); return; }
    if (sel === iSearchA) {
      if (qa) { setSearch(player, "admins", ""); openAdminList(player); }
      else openSearchBox(player, "admins", openAdminList);
      return;
    }
    openMain(player);
  });
}

function openAdminActions(player, entry) {
  CUR_PLAYER = player;
  const role = roleOf(player);
  const f = new ActionFormData();
  f.title(entry.name);
  f.body(GRAY + T(player, "bViewPerms") + ": " + WHITE + permSummary(player, entry.id, entry.name));
  f.button(PLAIN + T(player, "bViewPerms"), ICON.shield);
  if (role === "owner") f.button(PLAIN + T(player, "bEditPerms"), ICON.pencil);
  if (role === "owner") f.button(col("danger", player) + T(player, "bRemoveAdmin"), ICON.trash);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const sel = r.selection;
    if (sel === 0) { openViewPerms(player, entry); return; }
    if (role === "owner" && sel === 1) { openEditPerms(player, entry); return; }
    if (role === "owner" && sel === 2) { openConfirmRemoveAdmin(player, entry); return; }
    openAdminList(player);
  });
}

function openViewPerms(player, entry) {
  CUR_PLAYER = player;
  const all = getAdmins();
  const rec = all[entry.id] || all[pkey(entry.name)];
  const p = Object.assign({}, DEF_PERMS, (rec && rec.perms) || {});
  const f = new ActionFormData();
  f.title(entry.name);
  let body = GRAY + T(player, "chatPerms") + "\n";
  for (const it of PERMS) {
    if (it.key === "sfilter") body += "\n" + GRAY + T(player, "setPerms") + "\n";
    body += permLine(player, it, p[it.key]);
  }
  f.body(body);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function () { openAdminActions(player, entry); });
}

function openEditPerms(player, entry) {
  CUR_PLAYER = player;
  if (roleOf(player) !== "owner") return;
  const all = getAdmins();
  const rec = all[entry.id] || all[pkey(entry.name)];
  const cur = Object.assign({}, DEF_PERMS, (rec && rec.perms) || {});
  const f = permsForm(player, entry.name, cur, T(player, "bSave"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permitOwner(player)) return;
    const next = readPerms(r);
    const store = getAdmins();
    const k = store[entry.id] ? entry.id : pkey(entry.name);
    if (!store[k]) store[k] = { name: entry.name, perms: next };
    else store[k].perms = next;
    saveAdmins(store);
    addLog(player.name, "set perms", entry.name);
    say(player, T(player, "saved"));
    openAdminList(player);
  });
}

function openAddAdmin(player) {
  CUR_PLAYER = player;
  if (roleOf(player) !== "owner") { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const cands = [];
  for (const p of onlineList()) if (roleOf(p) === "none") cands.push(p);
  const names = [T(player, "noneOpt")].concat(cands.map(function (p) { return p.name; }));
  const f = permsForm(player, T(player, "bAddAdmin"), DEF_PERMS, T(player, "bSubmit"), names, true);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permitOwner(player)) return;
    const vals = r.formValues || [];
    const pickIdx = typeof vals[0] === "number" ? vals[0] : 0;
    const typed = cleanName(vals[1]);
    const next = readPerms(r);
    const picked = pickIdx > 0 ? cands[pickIdx - 1] : null;
    const wanted = typed || (picked ? picked.name : "");
    if (!wanted) { playSnd(player, "fail"); say(player, T(player, "needTarget")); openAdminList(player); return; }

    const target = findOnlineByName(wanted);
    const store = getAdmins();
    if (target) {
      store[target.id] = { name: target.name, perms: next };
      saveAdmins(store);
      try { target.addTag("admin"); } catch (e) {}
      addLog(player.name, "add admin", target.name);
      playSnd(player, "ok");
      say(player, T(player, "adminAdded") + target.name);
      say(target, T(target, "nowAdmin"));
    } else {
      const k = pkey(wanted);
      store[k] = { name: wanted, perms: next };
      saveAdmins(store);
      const g = getGrant();
      if (!g.some(function (x) { return x.n === k; })) g.push({ n: k, t: Date.now() });
      jset(K_GRANT, g);
      const rv = getRevoke();
      if (rv.indexOf(k) >= 0) jset(K_REVOKE, rv.filter(function (x) { return x !== k; }));
      addLog(player.name, "add admin (pending)", wanted);
      playSnd(player, "ok");
      say(player, T(player, "adminAdded") + wanted + T(player, "adminPending"));
    }
    openAdminList(player);
  });
}

function openAddOwner(player) {
  CUR_PLAYER = player;
  if (roleOf(player) !== "owner") { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const cands = [];
  for (const p of onlineList()) if (roleOf(p) !== "owner") cands.push(p);
  const names = [T(player, "noneOpt")].concat(cands.map(function (p) { return p.name; }));
  const f = new ModalFormData();
  f.title(T(player, "bAddOwner"));
  f.dropdown(WHITE + T(player, "fldOnline"), names, { defaultValueIndex: 0 });
  f.textField(WHITE + T(player, "fldName"), "");
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permitOwner(player)) return;
    const vals = r.formValues || [];
    const pickIdx = typeof vals[0] === "number" ? vals[0] : 0;
    const typed = cleanName(vals[1]);
    const picked = pickIdx > 0 ? cands[pickIdx - 1] : null;
    const wanted = typed || (picked ? picked.name : "");
    if (!wanted) { playSnd(player, "fail"); say(player, T(player, "needTarget")); openAdminList(player); return; }

    const target = findOnlineByName(wanted);
    if (target) {
      if (roleOf(target) === "owner") { playSnd(player, "fail"); say(player, T(player, "alreadyOwner")); openAdminList(player); return; }
      try { target.addTag("owner"); } catch (e) {}
      rememberOwner(target);
      addLog(player.name, "add owner", target.name);
      playSnd(player, "ok");
      say(player, T(player, "ownerAdded") + target.name);
      say(target, T(target, "nowOwnerMsg"));
    } else {
      const k = pkey(wanted);
      const g = getOwnerGrant();
      if (!g.some(function (x) { return x.n === k; })) g.push({ n: k, t: Date.now() });
      jset(K_OWNERGRANT, g);
      const rv = getRevoke();
      if (rv.indexOf(k) >= 0) jset(K_REVOKE, rv.filter(function (x) { return x !== k; }));
      addLog(player.name, "add owner (pending)", wanted);
      playSnd(player, "ok");
      say(player, T(player, "ownerAdded") + wanted + T(player, "adminPending"));
    }
    openAdminList(player);
  });
}

function openConfirmRemoveAdmin(player, entry) {
  CUR_PLAYER = player;
  if (roleOf(player) !== "owner") { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const f = new ActionFormData();
  f.title(T(player, "bRemoveAdmin"));
  f.body("\u00a7f\u00a7l" + fmt(T(player, "wRemoveAdmin"), { n: entry.name }) +
         "\n\n" + WHITE + T(player, "wSure"));
  f.button(col("danger", player) + T(player, "bYes"), ICON.confirm);
  f.button(col("back", player) + T(player, "bNo"), ICON.cancel);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permitOwner(player)) return;
    if (r.selection === 0) { doRemoveAdmin(player, entry); return; }
    openAdminActions(player, entry);
  });
}

function doRemoveAdmin(player, entry, quiet) {
  CUR_PLAYER = player;
  const target = findOnlineByName(entry.name);
  const store = getAdmins();
  if (target) {
    try { target.removeTag("admin"); } catch (e) {}
    delete store[entry.id];
    delete store[pkey(entry.name)];
    saveAdmins(store);
    addLog(player.name, "remove admin", entry.name);
    playSnd(player, "ok");
    say(player, T(player, "adminRemoved") + entry.name);
    say(target, T(target, "revokedJoin"));
  } else {
    delete store[entry.id];
    delete store[pkey(entry.name)];
    saveAdmins(store);
    const rk = pkey(entry.name);
    /* The revoke runs before the grants on join, so a grant left behind here
       would put the tag straight back on. Kill it now. */
    const g = getGrant();
    if (g.some(function (x) { return x.n === rk; })) jset(K_GRANT, g.filter(function (x) { return x.n !== rk; }));
    const og = getOwnerGrant();
    if (og.some(function (x) { return x.n === rk; })) jset(K_OWNERGRANT, og.filter(function (x) { return x.n !== rk; }));
    const rev = getRevoke();
    if (rev.indexOf(rk) < 0) rev.push(rk);
    jset(K_REVOKE, rev);
    addLog(player.name, "remove admin (pending)", entry.name);
    playSnd(player, "ok");
    say(player, T(player, "adminRemoved") + entry.name + T(player, "adminPending"));
  }
  if (!quiet) openAdminList(player);
}

function openAdminSelect(player) {
  CUR_PLAYER = player;
  if (roleOf(player) !== "owner") { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const qa = getSearch(player, "admins");
  const allA = adminEntries();
  const order = qa ? allA.filter(function (e) { return clean(e.name).indexOf(clean(qa)) >= 0; }) : allA;
  if (!order.length) { playSnd(player, "fail"); say(player, T(player, "noAdmins")); openAdminList(player); return; }
  const shown = order.slice(0, 40);
  const f = new ModalFormData();
  f.title(T(player, "bSelect"));
  for (const e of shown) f.toggle(WHITE + e.name, { defaultValue: false });
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permitOwner(player)) return;
    const vals = (r.formValues || []).filter(function (v) { return typeof v === "boolean"; });
    const picked = [];
    for (let i = 0; i < shown.length; i++) if (vals[i]) picked.push(shown[i]);
    if (!picked.length) { playSnd(player, "fail"); say(player, T(player, "nonePicked")); openAdminList(player); return; }
    openAdminBulkConfirm(player, picked);
  });
}

function openAdminBulkConfirm(player, picked) {
  CUR_PLAYER = player;
  if (roleOf(player) !== "owner") { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const f = new ActionFormData();
  f.title(T(player, "bSelect"));
  let body = GRAY + fmt(T(player, "wBulkCount"), { n: picked.length }) + "\n\n" + GRAY + T(player, "dSelAdmin") + "\n";
  for (const e of picked) body += WHITE + e.name + "\n";
  body += "\n" + WHITE + T(player, "wSure");
  f.body(body);
  f.button(col("danger", player) + T(player, "bYes"), ICON.confirm);
  f.button(col("back", player) + T(player, "bNo"), ICON.cancel);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permitOwner(player)) return;
    if (r.selection !== 0) { openAdminSelect(player); return; }
    for (const e of picked) doRemoveAdmin(player, e, true);
    playSnd(player, "ok");
    say(player, fmt(T(player, "bulkDone"), { n: picked.length }));
    sayWho(player, picked.map(function (e) { return e.name; }));
    openAdminList(player);
  });
}

/* ============ words screen ============ */

function wordIndexByKey(key) {
  const list = getWords();
  for (let i = 0; i < list.length; i++) if (list[i] && list[i].n === key) return i;
  return -1;
}

const SEARCH = {};

function skey(player, kind) { return (player.id || player.name) + ":" + kind; }
function getSearch(player, kind) { return SEARCH[skey(player, kind)] || ""; }
function setSearch(player, kind, v) { SEARCH[skey(player, kind)] = String(v || ""); }

function openSearchBox(player, kind, back) {
  CUR_PLAYER = player;
  const f = new ModalFormData();
  f.title(T(player, "bSearch"));
  f.textField(T(player, "searchLbl"), T(player, "searchHint"), { defaultValue: getSearch(player, kind) });
  open(f, player).then(function (r) {
    if (r.canceled) { back(player); return; }
    const v = (r.formValues && r.formValues[0]) || "";
    setSearch(player, kind, String(v).trim());
    back(player);
  });
}

function sayWho(player, names) {
  if (!names || !names.length) return;
  const cap = 12;
  let list = names.slice(0, cap).join(", ");
  if (names.length > cap) list += " " + fmt(T(player, "andMore"), { n: names.length - cap });
  say(player, GRAY + fmt(T(player, "bulkNames"), { list: list }));
}

function openWords(player, page) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") return;
  const q = getSearch(player, "words");
  const all = getWords();
  const list = q ? all.filter(function (w) { return clean(w.r).indexOf(clean(q)) >= 0; }) : all;
  const pages = Math.max(1, Math.ceil(list.length / LIST_PAGE));
  const p = Math.min(Math.max(0, page || 0), pages - 1);
  const slice = list.slice(p * LIST_PAGE, p * LIST_PAGE + LIST_PAGE);
  const f = new ActionFormData();
  f.title(T(player, "bWords") + (pages > 1 ? "  " + (p + 1) + "/" + pages : ""));
  f.body(GRAY + T(player, "dWords") + "\n\n" + GRAY + T(player, "wordsLbl") + ": " + cval("num", list.length) +
         (q ? "\n" + GRAY + fmt(T(player, "searchActive"), { q: q }) : "") +
         "\n" + GRAY + fmt(T(player, "blockedToday"), { n: cval("num", blockedToday()) }));
  for (const w of slice) f.button(PLAIN + w.r, ICON.pencil);
  const idx = { next: -1, prev: -1, add: -1, test: -1, copy: -1, apply: -1, sel: -1, clear: -1, back: -1, search: -1 };
  let n = slice.length;
  if (p + 1 < pages) { idx.next = n; n++; f.button(PLAIN + T(player, "bNext"), ICON.next); }
  if (p > 0) { idx.prev = n; n++; f.button(PLAIN + T(player, "bPrev"), ICON.back); }
  if (can(player, "add")) { idx.add = n; n++; f.button(col("add", player) + T(player, "bAddWord"), ICON.plus); }
  idx.search = n; n++; f.button(PLAIN + T(player, q ? "bClearSearch" : "bSearch"), ICON.search);
  idx.test = n; n++; f.button(PLAIN + T(player, "bTest"), ICON.play);
  idx.copy = n; n++; f.button(PLAIN + T(player, "bCopyWords"), ICON.text);
  if (can(player, "add") && list.length) { idx.apply = n; n++; f.button(PLAIN + T(player, "bApplyAll"), ICON.checkAll); }
  if (can(player, "remove") && list.length) { idx.sel = n; n++; f.button(col("danger", player) + T(player, "bSelect"), ICON.checkAll); }
  if (can(player, "clear")) { idx.clear = n; n++; f.button(col("danger", player) + T(player, "bClearAll"), ICON.trash); }
  idx.back = n; f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const sel = r.selection;
    if (sel < slice.length) { openWordActions(player, slice[sel].n, p); return; }
    if (sel === idx.next) { openWords(player, p + 1); return; }
    if (sel === idx.prev) { openWords(player, p - 1); return; }
    if (sel === idx.add) { openAddWord(player); return; }
    if (sel === idx.search) {
      if (getSearch(player, "words")) { setSearch(player, "words", ""); openWords(player); }
      else openSearchBox(player, "words", openWords);
      return;
    }
    if (sel === idx.test) { openTestMessage(player); return; }
    if (sel === idx.copy) { openCopyWords(player); return; }
    if (sel === idx.apply) { openApplyAll(player); return; }
    if (sel === idx.sel) { openWordSelect(player, p); return; }
    if (sel === idx.clear) { openClearConfirm(player); return; }
    openMain(player);
  });
}

function sendChunks(player, text) {
  CUR_PLAYER = player;
  const max = 220;
  let rest = String(text || "");
  let guard = 0;
  while (rest.length && guard < 40) {
    guard++;
    let cut = rest.length <= max ? rest.length : rest.lastIndexOf(", ", max);
    if (cut <= 0) cut = Math.min(max, rest.length);
    say(player, WHITE + rest.slice(0, cut));
    rest = rest.slice(cut).replace(/^,\s*/, "");
  }
}

const COPY_PAGE = 100;

function openCopyWords(player, page) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") return;
  const list = getWords();
  if (!list.length) { say(player, T(player, "noWords")); openWords(player); return; }
  const pages = Math.max(1, Math.ceil(list.length / COPY_PAGE));
  const p = Math.min(Math.max(0, page || 0), pages - 1);
  const slice = list.slice(p * COPY_PAGE, p * COPY_PAGE + COPY_PAGE);
  const text = slice.map(function (w) { return w.r; }).join(", ");
  const more = p + 1 < pages;
  const f = new ModalFormData();
  f.title(T(player, "bCopyWords") + (pages > 1 ? "  " + (p + 1) + "/" + pages : ""));
  f.textField(fmt(T(player, "copyLbl"), { n: slice.length }), "", { defaultValue: text });
  f.submitButton(PLAIN + T(player, more ? "bNext" : "bBack"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (more) { openCopyWords(player, p + 1); return; }
    openWords(player);
  });
}

function openWordActions(player, key, page) {
  CUR_PLAYER = player;
  const list = getWords();
  const i = wordIndexByKey(key);
  if (i < 0) { playSnd(player, "fail"); say(player, T(player, "wordNotFound")); openWords(player, page); return; }
  const w = list[i];
  const f = new ActionFormData();
  f.title(w.r);
  let body = GRAY + T(player, "bWords") + ": " + WHITE + (i + 1) + "/" + list.length;
  body += "\n" + GRAY + (w.h ? fmt(T(player, "statHits"), { n: cval("num", w.h) }) : T(player, "statNever"));
  if (w.l) body += "\n" + GRAY + fmt(T(player, "statLast"), { t: cval("time", fmtTime(w.l)) });
  f.body(body);
  const acts = [];
  if (can(player, "add") || can(player, "remove")) {
    f.button(PLAIN + T(player, w.m === 1 ? "matchOn" : "matchOff"), w.m === 1 ? ICON.power : ICON.powerOff);
    acts.push("match");
  }
  if (can(player, "wordwarn")) {
    const own = wordWarnSet(w);
    const lbl = own === null ? T(player, "wordWarnDefault")
      : own === 0 ? T(player, "wordWarnInstant")
      : fmt(T(player, "setWordWarn"), { v: cval("num", String(own)) });
    f.button(PLAIN + lbl, ICON.bell);
    acts.push("warn");
  }
  if (can(player, "remove")) { f.button(col("danger", player) + T(player, "bRemoveWord"), ICON.trash); acts.push("remove"); }
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  acts.push("back");
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const a = acts[r.selection];
    if (a === "match") {
      if (!can(player, "add") && !can(player, "remove")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); openWords(player, page); return; }
      const cur = getWords();
      const j = wordIndexByKey(key);
      if (j >= 0) { cur[j].m = cur[j].m === 1 ? 0 : 1; saveWords(cur); }
      playSnd(player, "ok");
      openWordActions(player, key, page);
      return;
    }
    if (a === "warn") {
      if (!can(player, "wordwarn")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); openWords(player, page); return; }
      openWordWarn(player, key, page);
      return;
    }
    if (a === "remove") { openConfirmRemoveWord(player, key, page); return; }
    openWords(player, page);
  });
}

/* One word can carry its own number of warnings: it then counts on its own
   and stops feeding the world-wide counter, so a number above the world limit
   still means something. "Default" puts the word back on the world setting. */
function saveWordWarn(player, key, page, value) {
  const cur = getWords();
  const j = wordIndexByKey(key);
  if (j < 0) { playSnd(player, "fail"); say(player, T(player, "wordNotFound")); openWords(player, page); return; }
  if (value === null || value === undefined) {
    delete cur[j].w;                     /* back to the world setting */
  } else {
    const n = Math.floor(Number(value));
    if (!isFinite(n) || n < 0) { openWordWarn(player, key, page); return; }
    cur[j].w = Math.min(WORD_WARN_MAX, n);
  }
  const ok = saveWords(cur);
  if (!ok) { openWordWarn(player, key, page); return; }
  addLog(player.name, "word warnings", cur[j].r + " " + (cur[j].w === undefined ? "default" : String(cur[j].w)));
  playSnd(player, "ok");
  say(player, T(player, "saved"));
  openWordWarn(player, key, page);
}

/* ---- bulk reset of every word that carries its own number ---- */

function wordWarnTargets() {
  const out = [];
  for (const w of getWords()) if (w && wordWarnSet(w) !== null) out.push(w.n);
  return out;
}

function openWordWarnReset(player) {
  CUR_PLAYER = player;
  if (!can(player, "wordwarn")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); openSettings(player); return; }
  const targets = wordWarnTargets();
  if (!targets.length) { playSnd(player, "fail"); say(player, T(player, "wwResetNone")); openSettings(player); return; }
  const f = new ActionFormData();
  f.title(T(player, "bWordWarnReset"));
  f.body(GRAY + fmt(T(player, "wwResetBody"), { n: targets.length }));
  f.button(col("danger", player) + T(player, "bYes"), ICON.confirm);
  f.button(col("back", player) + T(player, "bNo"), ICON.cancel);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "wordwarn")) return;
    if (r.selection !== 0) { openSettings(player); return; }
    /* The list is read again here. If it is not the one they were shown, no
       word is touched and they get a fresh confirmation with the new count. */
    const now = wordWarnTargets();
    let same = now.length === targets.length;
    if (same) for (let i = 0; i < now.length; i++) if (now[i] !== targets[i]) { same = false; break; }
    if (!same) {
      playSnd(player, "fail");
      say(player, T(player, "wwResetMoved"));
      openWordWarnReset(player);
      return;
    }
    const words = getWords();
    let n = 0;
    for (const w of words) { if (w && wordWarnSet(w) !== null) { delete w.w; n++; } }
    if (!n) { say(player, T(player, "wwResetNone")); openSettings(player); return; }
    const ok = saveWords(words);
    if (!ok) { openSettings(player); return; }
    addLog(player.name, "word warnings reset", String(n));
    playSnd(player, "ok");
    say(player, fmt(T(player, "wwResetDone"), { n: n }));
    openSettings(player);
  });
}

function openWordWarn(player, key, page) {
  CUR_PLAYER = player;
  if (!can(player, "wordwarn")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); openWords(player, page); return; }
  const i = wordIndexByKey(key);
  if (i < 0) { playSnd(player, "fail"); say(player, T(player, "wordNotFound")); openWords(player, page); return; }
  const w = getWords()[i];
  const own = wordWarnSet(w);
  const opts = [0, 1, 2, 3, 4, 5, 10];
  const f = new ActionFormData();
  f.title(T(player, "setWordWarnTitle"));
  f.body(GRAY + fmt(T(player, "wordWarnBody"), { w: WHITE + w.r }));
  f.button((own === null ? col("on", player) : PLAIN) + T(player, "wordWarnDefault"), ICON.refresh);
  for (const o of opts) f.button((own === o ? col("on", player) : PLAIN) + (o === 0 ? T(player, "wordWarnInstant") : String(o)), ICON.bell);
  f.button(PLAIN + T(player, "rCustom"), ICON.pencil);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!can(player, "wordwarn")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); openWords(player, page); return; }
    if (r.selection === 0) { saveWordWarn(player, key, page, null); return; }
    if (r.selection >= 1 && r.selection <= opts.length) { saveWordWarn(player, key, page, opts[r.selection - 1]); return; }
    if (r.selection === opts.length + 1) { openWordWarnCustom(player, key, page); return; }
    openWordActions(player, key, page);
  });
}

function openWordWarnCustom(player, key, page) {
  CUR_PLAYER = player;
  if (!can(player, "wordwarn")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); openWords(player, page); return; }
  const i = wordIndexByKey(key);
  if (i < 0) { playSnd(player, "fail"); say(player, T(player, "wordNotFound")); openWords(player, page); return; }
  const w = getWords()[i];
  const own = wordWarnSet(w);
  const f = new ModalFormData();
  f.title(T(player, "rCustom"));
  f.textField(WHITE + fmt(T(player, "wordWarnRange"), { max: WORD_WARN_MAX }), "", { defaultValue: own === null ? "" : String(own) });
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) { openWordWarn(player, key, page); return; }
    if (!can(player, "wordwarn")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); openWords(player, page); return; }
    const vals = r.formValues || [];
    const raw = String(vals[0] || "").trim();
    const n = /^[0-9]{1,2}$/.test(raw) ? parseInt(raw, 10) : -1;
    if (n < 0 || n > WORD_WARN_MAX) {
      playSnd(player, "fail");
      say(player, fmt(T(player, "wordWarnRange"), { max: WORD_WARN_MAX }));
      openWordWarnCustom(player, key, page);
      return;
    }
    saveWordWarn(player, key, page, n);
  });
}

function openConfirmRemoveWord(player, key, page) {
  CUR_PLAYER = player;
  const list = getWords();
  const i = wordIndexByKey(key);
  if (i < 0) { playSnd(player, "fail"); say(player, T(player, "wordNotFound")); openWords(player, page); return; }
  const w = list[i];
  const f = new ActionFormData();
  f.title(T(player, "bRemoveWord"));
  f.body("\u00a7f\u00a7l" + fmt(T(player, "wRemoveWord"), { w: w.r }) + "\n\n" + WHITE + T(player, "wSure"));
  f.button(col("danger", player) + T(player, "bYes"), ICON.confirm);
  f.button(col("back", player) + T(player, "bNo"), ICON.cancel);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "remove")) return;
    if (r.selection === 0) {
      const cur = getWords();
      const j = wordIndexByKey(key);
      if (j < 0) { playSnd(player, "fail"); say(player, T(player, "wordNotFound")); openWords(player, page); return; }
      const gone = cur[j].r;
      cur.splice(j, 1);
      saveWords(cur);
      addLog(player.name, "remove word", gone);
      playSnd(player, "ok");
      say(player, T(player, "wordRemoved") + gone);
      openWords(player, page);
      return;
    }
    openWordActions(player, key, page);
  });
}

function openWordSelect(player, page) {
  CUR_PLAYER = player;
  if (!can(player, "remove")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const q = getSearch(player, "words");
  const all = getWords();
  const list = q ? all.filter(function (w) { return clean(w.r).indexOf(clean(q)) >= 0; }) : all;
  if (!list.length) { playSnd(player, "fail"); say(player, T(player, "noWords")); openWords(player, page); return; }
  const shown = list.slice(0, 40);
  const f = new ModalFormData();
  f.title(T(player, "bSelect"));
  for (const w of shown) f.toggle(WHITE + w.r, { defaultValue: false });
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "remove")) return;
    const vals = (r.formValues || []).filter(function (v) { return typeof v === "boolean"; });
    const keys = [];
    for (let i = 0; i < shown.length; i++) if (vals[i]) keys.push(shown[i].n);
    if (!keys.length) { playSnd(player, "fail"); say(player, T(player, "nonePicked")); openWords(player, page); return; }
    const picked = [];
    for (let i = 0; i < shown.length; i++) if (vals[i]) picked.push(shown[i]);
    openWordBulkConfirm(player, picked, page);
  });
}

function openWordBulkConfirm(player, picked, page) {
  CUR_PLAYER = player;
  if (!can(player, "remove")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const f = new ActionFormData();
  f.title(T(player, "bSelect"));
  let body = GRAY + fmt(T(player, "wBulkCount"), { n: picked.length }) + "\n\n" + GRAY + T(player, "dSelWords") + "\n";
  for (const w of picked) body += WHITE + w.r + "\n";
  body += "\n" + WHITE + T(player, "wSure");
  f.body(body);
  f.button(col("danger", player) + T(player, "bYes"), ICON.confirm);
  f.button(col("back", player) + T(player, "bNo"), ICON.cancel);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "remove")) return;
    if (r.selection !== 0) { openWords(player, page); return; }
    const cur = getWords();
    const gone = [];
    for (const w of picked) {
      for (let i = 0; i < cur.length; i++) {
        if (cur[i] && cur[i].n === w.n) { gone.push(cur[i].r); cur.splice(i, 1); break; }
      }
    }
    saveWords(cur);
    for (const g of gone) addLog(player.name, "remove word", g);
    playSnd(player, "ok");
    say(player, fmt(T(player, "bulkDone"), { n: gone.length }));
    sayWho(player, gone);
    openWords(player, page);
  });
}

function openApplyAll(player) {
  CUR_PLAYER = player;
  if (!can(player, "add")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const n = getWords().length;
  if (!n) { playSnd(player, "fail"); say(player, T(player, "noWords")); openWords(player); return; }
  const f = new ActionFormData();
  f.title(T(player, "bApplyAll"));
  f.body(GRAY + fmt(T(player, "applyOn"), { n: n }) + "\n" + GRAY + fmt(T(player, "applyOff"), { n: n }));
  f.button(col("add", player) + fmt(T(player, "applyOn"), { n: n }), ICON.confirm);
  f.button(PLAIN + fmt(T(player, "applyOff"), { n: n }), ICON.cancel);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "add")) return;
    const sel = r.selection;
    if (sel > 1) { openWords(player); return; }
    const mode = sel === 0 ? 1 : 0;
    const list = getWords();
    for (const w of list) w.m = mode;
    saveWords(list);
    addLog(player.name, mode === 1 ? "matching on (all)" : "matching off (all)", String(list.length));
    playSnd(player, "ok");
    say(player, fmt(T(player, "applyDone"), { n: list.length }));
    openWords(player);
  });
}

function openTestMessage(player) {
  CUR_PLAYER = player;
  const f = new ModalFormData();
  f.title(T(player, "bTest"));
  f.textField(WHITE + T(player, "fldTest"), "");
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const vals = r.formValues || [];
    const raw = String(vals[0] || "");
    const cleaned = clean(raw);
    /* Same selection the live filter makes, so the screen names the word the
       filter would act on. Nothing is credited, logged or counted here. */
    const matches = findAll(cleaned);
    const hit = matches.length ? pickWord(matches, settings()).word : null;
    const f2 = new ActionFormData();
    f2.title(T(player, "bTest"));
    f2.body(WHITE + raw + "\n\n" + (hit
      ? "\u00a7f\u00a7l" + fmt(T(player, "testHit"), { w: hit.r })
      : "\u00a7f\u00a7l" + T(player, "testNone")));
    f2.button(col("back", player) + T(player, "bBack"), ICON.back);
    open(f2, player).then(function () { openWords(player); });
  });
}

function openShortConfirm(player, raw, done) {
  CUR_PLAYER = player;
  const f = new ActionFormData();
  f.title(T(player, "bAddWord"));
  f.body(GRAY + fmt(T(player, "shortWarn"), { w: raw }));
  f.button(col("add", player) + T(player, "bYes"), ICON.plus);
  f.button(col("back", player) + T(player, "bCancel"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) { done(false); return; }
    done(r.selection === 0);
  });
}

/* One add path for the panel, the command and anything else, with the
   short-or-common check in front of it. */
function addWordFlow(player, raw, mode, then) {
  CUR_PLAYER = player;
  const n = clean(raw);
  if (!n) { playSnd(player, "fail"); say(player, T(player, "wordEmpty")); then(); return; }
  const list = getWords();
  for (const w of list) if (w.n === n) { playSnd(player, "fail"); say(player, T(player, "wordExists")); then(); return; }
  const put = function (go) {
    if (!go) { then(); return; }
    const l2 = getWords();
    l2.push({ r: raw, n: n, m: mode || 0, h: 0, l: 0 });
    saveWords(l2);
    addLog(player.name, "add word", raw);
    playSnd(player, "ok");
    say(player, T(player, "wordAdded") + raw);
    then();
  };
  if (shortWord(n)) openShortConfirm(player, raw, put);
  else put(true);
}

function openAddWord(player) {
  CUR_PLAYER = player;
  if (!can(player, "add")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const f = new ModalFormData();
  f.title(T(player, "bAddWord"));
  f.textField(WHITE + T(player, "fldWord"), "");
  f.toggle(WHITE + T(player, "fldMatch"), { defaultValue: false });
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "add")) return;
    const vals = r.formValues || [];
    const raw = String(vals[0] || "").trim();
    const mode = vals[1] === true ? 1 : 0;
    addWordFlow(player, raw, mode, function () { openWords(player); });
  });
}

function openClearConfirm(player) {
  CUR_PLAYER = player;
  if (!can(player, "clear")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const n = getWords().length;
  const f = new ActionFormData();
  f.title(T(player, "bClearAll"));
  f.body("\u00a7f\u00a7l" + fmt(T(player, "wClearAll"), { n: n }) + "\n\n" + WHITE + T(player, "wSure"));
  f.button(col("danger", player) + T(player, "bYes"), ICON.confirm);
  f.button(col("back", player) + T(player, "bNo"), ICON.cancel);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "clear")) return;
    if (r.selection === 0) {
      saveWords([]);
      addLog(player.name, "clear list", "");
      playSnd(player, "ok");
      say(player, T(player, "listCleared"));
    }
    openWords(player);
  });
}

/* ============ mute list ============ */

function openMuteList(player, page) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") return;
  const qm = getSearch(player, "mutes");
  const allM = mutedList();
  const list = qm ? allM.filter(function (e) { return clean(e.name).indexOf(clean(qm)) >= 0; }) : allM;
  const pages = Math.max(1, Math.ceil(list.length / LIST_PAGE));
  const p = Math.min(Math.max(0, page || 0), pages - 1);
  const slice = list.slice(p * LIST_PAGE, p * LIST_PAGE + LIST_PAGE);
  const f = new ActionFormData();
  f.title(T(player, "bMutes") + (pages > 1 ? "  " + (p + 1) + "/" + pages : ""));
  f.body(GRAY + T(player, "dMutes") + "\n\n" + GRAY + (list.length ? T(player, "bMutes") + ": " + cval("num", list.length) : T(player, "noMutes")) +
         (qm ? "\n" + GRAY + fmt(T(player, "searchActive"), { q: qm }) : ""));
  for (const e of slice) {
    const left = e.rec.mu === -1 ? T(player, "permanent") : durText(e.rec.mu - Date.now());
    f.button(mark(e.name) + "  " + cval("time", left), ICON.mute);
  }
  const idx = { next: -1, prev: -1, add: -1, rem: -1, back: -1, search: -1 };
  let n = slice.length;
  if (p + 1 < pages) { idx.next = n; n++; f.button(PLAIN + T(player, "bNext"), ICON.next); }
  if (p > 0) { idx.prev = n; n++; f.button(PLAIN + T(player, "bPrev"), ICON.back); }
  if (can(player, "mute")) { idx.add = n; n++; f.button(col("add", player) + T(player, "bAddMute"), ICON.plus); }
  if (can(player, "unmute") && list.length) { idx.rem = n; n++; f.button(col("danger", player) + T(player, "bSelect"), ICON.checkAll); }
  if (allM.length) { idx.search = n; n++; f.button(PLAIN + T(player, qm ? "bClearSearch" : "bSearch"), ICON.search); }
  idx.back = n; f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const sel = r.selection;
    if (sel < slice.length) { openMutePlayer(player, slice[sel].name, p); return; }
    if (sel === idx.next) { openMuteList(player, p + 1); return; }
    if (sel === idx.prev) { openMuteList(player, p - 1); return; }
    if (sel === idx.add) { openMuteAdd(player); return; }
    if (sel === idx.rem) { openMuteRemove(player); return; }
    if (sel === idx.search) {
      if (qm) { setSearch(player, "mutes", ""); openMuteList(player, 0); }
      else openSearchBox(player, "mutes", function (pl) { openMuteList(pl, 0); });
      return;
    }
    openMain(player);
  });
}

function openMuteAdd(player) {
  CUR_PLAYER = player;
  if (!can(player, "mute")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const online = onlineList();
  const names = [T(player, "noneOpt")].concat(online.map(function (x) { return x.name; }));
  const f = new ModalFormData();
  f.title(T(player, "bAddMute"));
  f.dropdown(WHITE + T(player, "fldOnline"), names, { defaultValueIndex: 0 });
  f.textField(WHITE + T(player, "fldName"), "");
  f.textField(WHITE + T(player, "fldDur"), "");
  f.toggle(WHITE + T(player, "fldPerm"), { defaultValue: false });
  f.textField(WHITE + T(player, "fldReason"), "");
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "mute")) return;
    const vals = r.formValues || [];
    const pickIdx = typeof vals[0] === "number" ? vals[0] : 0;
    const typed = cleanName(vals[1]);
    const durRaw = String(vals[2] || "").trim();
    const perm = vals[3] === true;
    const reason = String(vals[4] || "").trim().slice(0, 50);
    const picked = pickIdx > 0 ? online[pickIdx - 1] : null;
    const targetName = typed || (picked ? picked.name : "");
    if (!targetName) { playSnd(player, "fail"); say(player, T(player, "needTarget")); openMuteList(player); return; }
    const tp = findOnlineByName(targetName);
    if (isOwnerTarget(targetName, tp ? tp.id : null)) { playSnd(player, "fail"); say(player, T(player, "noMuteTarget")); openMuteList(player); return; }
    if (perm) {
      const res1 = applyMute(targetName, -1, player.name, reason);
      if (!res1 || res1.err) {
        playSnd(player, "fail");
        say(player, muteErrText(player, res1));
        openMuteList(player);
        return;
      }
    } else {
      const min = parseDur(durRaw);
      if (min === null) {
        playSnd(player, "fail");
        say(player, T(player, "badDur"));
        openMuteAdd(player);
        return;
      }
      const res2 = applyMute(targetName, min, player.name, reason);
      if (!res2 || res2.err) {
        playSnd(player, "fail");
        say(player, muteErrText(player, res2));
        openMuteList(player);
        return;
      }
    }
    addLog(player.name, "mute", targetName);
    playSnd(player, "ok");
    openMuteList(player);
  });
}

function openMuteRemove(player) {
  CUR_PLAYER = player;
  if (!can(player, "unmute")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const list = mutedList();
  if (!list.length) { playSnd(player, "fail"); say(player, T(player, "noMutes")); openMuteList(player); return; }
  const f = new ModalFormData();
  f.title(T(player, "bSelect"));
  for (const e of list) {
    const left = e.rec.mu === -1 ? T(player, "permanent") : durText(e.rec.mu - Date.now());
    f.toggle(WHITE + e.name + GRAY + "  " + left, { defaultValue: false });
  }
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "unmute")) return;
    const vals = (r.formValues || []).filter(function (v) { return typeof v === "boolean"; });
    const picked = [];
    for (let i = 0; i < list.length; i++) if (vals[i]) picked.push(list[i].name);
    if (!picked.length) { playSnd(player, "fail"); say(player, T(player, "nonePicked")); openMuteList(player); return; }
    openMuteBulkConfirm(player, picked);
  });
}

function openMuteBulkConfirm(player, picked) {
  CUR_PLAYER = player;
  if (!can(player, "unmute")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const f = new ActionFormData();
  f.title(T(player, "bSelect"));
  let body = GRAY + fmt(T(player, "wBulkCount"), { n: picked.length }) + "\n\n" + GRAY + T(player, "dSelMute") + "\n";
  for (const nm of picked) body += WHITE + nm + "\n";
  body += "\n" + WHITE + T(player, "wSure");
  f.body(body);
  f.button(col("danger", player) + T(player, "bYes"), ICON.confirm);
  f.button(col("back", player) + T(player, "bNo"), ICON.cancel);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "unmute")) return;
    if (r.selection !== 0) { openMuteList(player); return; }
    for (const nm of picked) { clearMute(nm, player.name); addLog(player.name, "unmute", nm); }
    playSnd(player, "ok");
    say(player, fmt(T(player, "bulkDone"), { n: picked.length }));
    sayWho(player, picked);
    openMuteList(player);
  });
}

function openMutePlayer(player, name, page) {
  CUR_PLAYER = player;
  const rec = liveRec(name);
  const f = new ActionFormData();
  f.title(name);
  let body = GRAY;
  if (rec.mu === -1) body += T(player, "permanent");
  else if (rec.mu > 0) body += fmt(T(player, "remaining"), { t: cval("time", durText(rec.mu - Date.now())) });
  else body += T(player, "noMutes");
  if (rec.mb) body += "\n" + GRAY + fmt(T(player, "mutedBy"), { b: WHITE + rec.mb, t: WHITE + fmtTime(rec.mt) });
  if (rec.mr) body += "\n" + GRAY + T(player, "fldReason2") + ": " + WHITE + rec.mr;
  f.body(body);
  f.button(PLAIN + T(player, "bSetDur"), ICON.clock);
  f.button(PLAIN + T(player, "bPermMute"), ICON.lock);
  f.button(col("danger", player) + T(player, "bRemoveMute"), ICON.unlock);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const sel = r.selection;
    if (sel === 0) { openSetDur(player, name, page); return; }
    if (sel === 1) {
      if (!can(player, "mute")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); openMutePlayer(player, name, page); return; }
      const rp = applyMute(name, -1, player.name, rec.mr || "");
      if (!rp || rp.err) { playSnd(player, "fail"); say(player, muteErrText(player, rp)); openMutePlayer(player, name, page); return; }
      addLog(player.name, "mute (permanent)", name);
      playSnd(player, "ok");
      openMutePlayer(player, name, page);
      return;
    }
    if (sel === 2) {
      if (!can(player, "unmute")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); openMutePlayer(player, name, page); return; }
      clearMute(name, player.name);
      addLog(player.name, "unmute", name);
      playSnd(player, "ok");
      say(player, T(player, "unmutedOk") + name);
      openMuteList(player, page);
      return;
    }
    openMuteList(player, page);
  });
}

const DUR_PRESETS = [10, 30, 60, 360, 720, 1440, 10080, 43200];

function openSetDur(player, name, page) {
  CUR_PLAYER = player;
  if (!can(player, "mute")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  if (isOwnerTarget(name)) { playSnd(player, "fail"); say(player, T(player, "noMuteTarget")); openMutePlayer(player, name, page); return; }
  const rec = liveRec(name);
  const f = new ActionFormData();
  f.title(T(player, "bSetDur") + " - " + name);
  let body = GRAY + T(player, "dSetDur");
  if (rec.mu === -1) body += "\n" + GRAY + T(player, "permanent");
  else if (rec.mu > 0) body += "\n" + GRAY + fmt(T(player, "remaining"), { t: cval("time", durText(rec.mu - Date.now())) });
  f.body(body);
  for (const m of DUR_PRESETS) f.button(PLAIN + cval("time", durText(m * 60000)), ICON.clock);
  const iPerm = DUR_PRESETS.length;
  f.button(PLAIN + T(player, "permanent"), ICON.lock);
  const iCustom = iPerm + 1;
  f.button(PLAIN + T(player, "bCustomDur"), ICON.pencil);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "mute")) return;
    const sel = r.selection;
    if (sel < DUR_PRESETS.length) {
      const res = applyMute(name, DUR_PRESETS[sel], player.name, rec.mr || "");
      if (!res || res.err) { playSnd(player, "fail"); say(player, muteErrText(player, res)); openMutePlayer(player, name, page); return; }
      addLog(player.name, "mute", name);
      playSnd(player, "ok");
      say(player, fmt(T(player, "muteSet"), { p: name, t: durText(DUR_PRESETS[sel] * 60000) }));
      openMutePlayer(player, name, page);
      return;
    }
    if (sel === iPerm) {
      const res = applyMute(name, -1, player.name, rec.mr || "");
      if (!res || res.err) { playSnd(player, "fail"); say(player, muteErrText(player, res)); openMutePlayer(player, name, page); return; }
      addLog(player.name, "mute (permanent)", name);
      playSnd(player, "ok");
      say(player, fmt(T(player, "muteSet"), { p: name, t: T(player, "permanent") }));
      openMutePlayer(player, name, page);
      return;
    }
    if (sel === iCustom) { openSetDurCustom(player, name, page); return; }
    openMutePlayer(player, name, page);
  });
}

function openSetDurCustom(player, name, page) {
  CUR_PLAYER = player;
  if (!can(player, "mute")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  if (isOwnerTarget(name)) { playSnd(player, "fail"); say(player, T(player, "noMuteTarget")); openMutePlayer(player, name, page); return; }
  const cur = liveRec(name);
  const f = new ModalFormData();
  f.title(name);
  f.textField(WHITE + T(player, "fldDur"), "");
  f.toggle(WHITE + T(player, "fldPerm"), { defaultValue: false });
  f.textField(WHITE + T(player, "fldReason"), "", { defaultValue: String(cur.mr || "") });
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "mute")) return;
    const vals = r.formValues || [];
    const raw = String(vals[0] || "").trim();
    const perm = vals[1] === true;
    const reason = String(vals[2] || "").trim().slice(0, 50);
    if (perm) {
      const rd1 = applyMute(name, -1, player.name, reason);
      if (!rd1 || rd1.err) { playSnd(player, "fail"); say(player, muteErrText(player, rd1)); openMutePlayer(player, name, page); return; }
      addLog(player.name, "mute (permanent)", name);
      playSnd(player, "ok");
    } else {
      const min = parseDur(raw);
      if (min === null) { playSnd(player, "fail"); say(player, T(player, "badDur")); openSetDurCustom(player, name, page); return; }
      const rd2 = applyMute(name, min, player.name, reason);
      if (!rd2 || rd2.err) { playSnd(player, "fail"); say(player, muteErrText(player, rd2)); openMutePlayer(player, name, page); return; }
      addLog(player.name, "mute", name);
      playSnd(player, "ok");
    }
    openMutePlayer(player, name, page);
  });
}

/* ============ info players ============ */

function stateText(player, name) {
  CUR_PLAYER = player;
  const p = findOnlineByName(name);
  if (p) {
    const r = roleOf(p);
    if (r === "owner") return T(player, "stOwner");
    if (r === "admin") return T(player, "stAdmin");
  }
  const rec = liveRec(name);
  if (rec.mu) return T(player, "stMuted");
  return T(player, "stClean");
}

function wipeCandidates() {
  const out = [];
  const seen = {};
  for (const e of everyPlayer()) {
    const nm = String(e.name || "");
    if (!nm) continue;
    if (seen[pkey(nm)]) continue;
    if (isOwnerTarget(nm)) continue;
    seen[pkey(nm)] = true;
    out.push(nm);
  }
  return out;
}

/* Remove every record the mod keeps about one player. Never touches an owner. */
function wipePlayer(name, by, actor) {
  if (!actor || roleOf(actor) === "none" || !can(actor, "wipe")) return false;
  const p = findOnlineByName(name);
  const id = p ? p.id : null;
  if (isOwnerTarget(name, id)) return false;
  const nk = pkey(name);

  const all = allPlayers();
  for (const k in all) {
    const r = all[k];
    if (!r) continue;
    if ((id && r.i === id) || pkey(r.n || k) === nk) delete all[k];
  }
  savePlayers(all);

  const st = getAdmins();
  for (const k in st) {
    const r = st[k];
    if (!r) continue;
    if ((id && (r.id === id || k === id)) || pkey(r.name || k) === nk) delete st[k];
  }
  saveAdmins(st);

  if (p) { try { p.removeTag("admin"); } catch (e) {} }
  else {
    const rev = getRevoke();
    if (rev.indexOf(nk) < 0) { rev.push(nk); jset(K_REVOKE, rev); }
  }

  dropWhite(name, id);

  const g = getGrant();
  if (g.some(function (x) { return x.n === nk; })) jset(K_GRANT, g.filter(function (x) { return x.n !== nk; }));

  const ow = getOwners();
  const kept = ow.filter(function (e) { return !(e && pkey(e.n || "") === nk); });
  if (kept.length !== ow.length) jsets(K_OWNERS, kept);

  addLog(String(by || ""), "wipe player", name);
  return true;
}

function openConfirmWipe(player, picked) {
  CUR_PLAYER = player;
  const f = new ActionFormData();
  f.title(T(player, "bCustomize"));
  f.body(WHITE + fmt(T(player, "wWipe"), { n: picked.length }) +
         "\n\n" + GRAY + picked.join(", ") +
         "\n\n" + WHITE + T(player, "wSure"));
  f.button(col("danger", player) + T(player, "bYes"), ICON.confirm);
  f.button(col("back", player) + T(player, "bNo"), ICON.cancel);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "wipe")) return;
    if (r.selection !== 0) { openInfo(player); return; }
    let n = 0;
    for (const nm of picked) { if (wipePlayer(nm, player.name, player)) n++; }
    playSnd(player, n ? "ok" : "fail");
    say(player, fmt(T(player, "wipedOk"), { n: n }));
    openInfo(player);
  });
}

function openCustomize(player) {
  CUR_PLAYER = player;
  if (!can(player, "wipe")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const names = wipeCandidates();
  if (!names.length) { playSnd(player, "fail"); say(player, T(player, "noPlayers")); openInfo(player); return; }
  const shown = names.slice(0, 40);
  const f = new ModalFormData();
  f.title(T(player, "bSelect"));
  for (const nm of shown) f.toggle(WHITE + nm, { defaultValue: false });
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "wipe")) return;
    const vals = (r.formValues || []).filter(function (v) { return typeof v === "boolean"; });
    const picked = [];
    for (let i = 0; i < shown.length; i++) if (vals[i]) picked.push(shown[i]);
    if (!picked.length) { playSnd(player, "fail"); say(player, T(player, "nonePicked")); openInfo(player); return; }
    openConfirmWipe(player, picked);
  });
}

function openPlayerLog(player, name) {
  CUR_PLAYER = player;
  const rec = liveRec(name);
  const h = Array.isArray(rec.h) ? rec.h : [];
  const f = new ActionFormData();
  f.title(T(player, "bPlayerLog") + " - " + name);
  let body = WHITE + name + "\n\n";
  if (!h.length) body += GRAY + T(player, "histEmpty");
  else {
    for (const e of h) {
      const act = e.a === "perm" ? T(player, "actPerm") : e.a === "unmute" ? T(player, "actUnmute") : T(player, "actTemp");
      body += WHITE + fmtTime(e.t) + GRAY + " - " + WHITE + act + GRAY + " - " + WHITE + (e.b || "-") + "\n";
      if (e.r) body += GRAY + "   " + e.r + "\n";
      body += "\n";
    }
  }
  f.body(body);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    openPlayerInfo(player, name);
  });
}

function openInfo(player, page) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") return;
  const qp = getSearch(player, "players");
  const everyone = everyPlayer();
  const list = qp ? everyone.filter(function (e) { return String(e.name).toLowerCase().indexOf(qp.toLowerCase()) >= 0; }) : everyone;
  const pages = Math.max(1, Math.ceil(list.length / LIST_PAGE));
  const p = Math.min(Math.max(0, page || 0), pages - 1);
  const slice = list.slice(p * LIST_PAGE, p * LIST_PAGE + LIST_PAGE);
  const f = new ActionFormData();
  f.title(T(player, "bInfo") + (pages > 1 ? "  " + (p + 1) + "/" + pages : ""));
  f.body(GRAY + T(player, "dInfo") + "\n\n" + GRAY + (list.length ? T(player, "pickPlayer") : (qp ? T(player, "noMatch") : T(player, "noPlayers"))) +
         (qp ? "\n" + GRAY + fmt(T(player, "searchActive"), { q: qp }) : ""));
  for (const e of slice) {
    const rec = e.rec || liveRec(e.name);
    let tail = "";
    if (rec.mu === -1) tail = T(player, "permanent");
    else if (rec.mu > 0) tail = durText(rec.mu - Date.now());
    else if (rec.s) tail = rec.s + "/" + settings().warnLimit;
    f.button(mark(e.unknown ? T(player, "unknownPlayer") + " (" + e.name + ")" : e.name) + (tail ? "  " + cval("time", tail) : ""), ICON.info);
  }
  let n = slice.length;
  let iNext = -1;
  let iPrev = -1;
  let iWipe = -1;
  if (p + 1 < pages) { iNext = n; n++; f.button(PLAIN + T(player, "bNext"), ICON.next); }
  if (p > 0) { iPrev = n; n++; f.button(PLAIN + T(player, "bPrev"), ICON.back); }
  if (can(player, "wipe")) { iWipe = n; n++; f.button(col("danger", player) + T(player, "bSelect"), ICON.checkAll); }
  let iClean = -1;
  if (roleOf(player) === "owner") { iClean = n; n++; f.button(col("danger", player) + T(player, "bClean"), ICON.trash); }
  let iSearch = n; n++; f.button(PLAIN + T(player, qp ? "bClearSearch" : "bSearch"), ICON.search);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const sel = r.selection;
    if (sel < slice.length) { openPlayerInfo(player, slice[sel].name, p); return; }
    if (sel === iNext) { openInfo(player, p + 1); return; }
    if (sel === iPrev) { openInfo(player, p - 1); return; }
    if (sel === iWipe) { openCustomize(player); return; }
    if (sel === iClean) { openCleanConfirm(player); return; }
    if (sel === iSearch) {
      if (getSearch(player, "players")) { setSearch(player, "players", ""); openInfo(player); }
      else openSearchBox(player, "players", openInfo);
      return;
    }
    openMain(player);
  });
}


function openPlayerInfo(player, name, page) {
  CUR_PLAYER = player;
  const set = settings();
  const rec = liveRec(name);
  const f = new ActionFormData();
  f.title(name);
  let body = GRAY + fmt(T(player, "stateLbl"), { s: WHITE + stateText(player, name) });
  body += "\n" + GRAY + fmt(T(player, "warnCount"), { n: cval("num", rec.s), limit: cval("num", set.warnLimit) });
  if (isWhite(name)) body += "\n" + GRAY + T(player, "bWhite") + ": " + cval("on", T(player, "on"));
  if (rec.mu === -1) body += "\n" + GRAY + T(player, "permanent");
  else if (rec.mu > 0) body += "\n" + GRAY + fmt(T(player, "remaining"), { t: cval("time", durText(rec.mu - Date.now())) });
  if (rec.mb) body += "\n" + GRAY + fmt(T(player, "mutedBy"), { b: WHITE + rec.mb, t: WHITE + fmtTime(rec.mt) });
  f.body(body);
  f.button(PLAIN + T(player, "bMute"), ICON.mute);
  f.button(PLAIN + T(player, "bUnmute"), ICON.unlock);
  f.button(col("danger", player) + T(player, "bClearWarn"), ICON.bellReset);
  f.button(PLAIN + T(player, "bPlayerLog"), ICON.log);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const sel = r.selection;
    if (sel === 0) { openInfoMute(player, name, page); return; }
    if (sel === 1) {
      if (!can(player, "unmute")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); openPlayerInfo(player, name, page); return; }
      if (!rec.mu) { playSnd(player, "fail"); say(player, T(player, "notMuted")); openPlayerInfo(player, name, page); return; }
      clearMute(name, player.name);
      addLog(player.name, "unmute", name);
      playSnd(player, "ok");
      say(player, T(player, "unmutedOk") + name);
      openPlayerInfo(player, name, page);
      return;
    }
    if (sel === 2) {
      if (!can(player, "clearwarn")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); openPlayerInfo(player, name, page); return; }
      wrec(name, { s: 0, mc: 0, lw: 0 });
      addLog(player.name, "clear warnings", name);
      playSnd(player, "ok");
      say(player, T(player, "saved"));
      openPlayerInfo(player, name, page);
      return;
    }
    if (sel === 3) { openPlayerLog(player, name); return; }
    openInfo(player, page);
  });
}

function openInfoMute(player, name, page) {
  CUR_PLAYER = player;
  if (!can(player, "mute")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  if (isOwnerTarget(name)) { playSnd(player, "fail"); say(player, T(player, "noMuteTarget")); openPlayerInfo(player, name, page); return; }
  const f = new ModalFormData();
  f.title(name);
  f.textField(WHITE + T(player, "fldDur"), "");
  f.toggle(WHITE + T(player, "fldPerm"), { defaultValue: false });
  f.textField(WHITE + T(player, "fldReason"), "");
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "mute")) return;
    const vals = r.formValues || [];
    const raw = String(vals[0] || "").trim();
    const perm = vals[1] === true;
    const reason = String(vals[2] || "").trim().slice(0, 50);
    if (perm) {
      const ri1 = applyMute(name, -1, player.name, reason);
      if (!ri1 || ri1.err) { playSnd(player, "fail"); say(player, muteErrText(player, ri1)); openPlayerInfo(player, name, page); return; }
      addLog(player.name, "mute (permanent)", name);
    } else {
      const min = parseDur(raw);
      if (min === null) { playSnd(player, "fail"); say(player, T(player, "badDur")); openInfoMute(player, name, page); return; }
      const ri2 = applyMute(name, min, player.name, reason);
      if (!ri2 || ri2.err) { playSnd(player, "fail"); say(player, muteErrText(player, ri2)); openPlayerInfo(player, name, page); return; }
      addLog(player.name, "mute", name);
    }
    playSnd(player, "ok");
    openPlayerInfo(player, name, page);
  });
}

/* ============ white list ============ */

function openWhite(player) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") return;
  const qw = getSearch(player, "white");
  const allW = whiteList();
  const list = qw ? allW.filter(function (e) { return clean(e.name).indexOf(clean(qw)) >= 0; }) : allW;
  const f = new ActionFormData();
  f.title(T(player, "bWhite"));
  f.body(GRAY + T(player, "dWhite") + "\n\n" + GRAY + (list.length ? T(player, "bWhite") + ": " + cval("num", list.length) : T(player, "noPlayers")) +
         (qw ? "\n" + GRAY + fmt(T(player, "searchActive"), { q: qw }) : ""));
  for (const e of list) f.button(mark(e.name), ICON.white);
  const idx = { add: -1, sel: -1, back: -1, search: -1 };
  let n = list.length;
  if (can(player, "wl") && list.length) { idx.sel = n; n++; f.button(col("danger", player) + T(player, "bSelect"), ICON.checkAll); }
  if (can(player, "wl")) { idx.add = n; n++; f.button(col("add", player) + T(player, "bAddWhite"), ICON.plus); }
  if (allW.length) { idx.search = n; n++; f.button(PLAIN + T(player, qw ? "bClearSearch" : "bSearch"), ICON.search); }
  idx.back = n; f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const sel = r.selection;
    if (sel < list.length) { openWhitePlayer(player, list[sel].name); return; }
    if (sel === idx.add) { openWhiteAdd(player); return; }
    if (sel === idx.sel) { openWhiteSelect(player); return; }
    if (sel === idx.search) {
      if (qw) { setSearch(player, "white", ""); openWhite(player); }
      else openSearchBox(player, "white", openWhite);
      return;
    }
    openMain(player);
  });
}

function openWhiteSelect(player) {
  CUR_PLAYER = player;
  if (!can(player, "wl")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const list = whiteList();
  if (!list.length) { playSnd(player, "fail"); say(player, T(player, "noPlayers")); openWhite(player); return; }
  const shown = list.slice(0, 40);
  const f = new ModalFormData();
  f.title(T(player, "bSelect"));
  for (const e of shown) f.toggle(WHITE + e.name, { defaultValue: false });
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "wl")) return;
    const vals = (r.formValues || []).filter(function (v) { return typeof v === "boolean"; });
    const picked = [];
    for (let i = 0; i < shown.length; i++) if (vals[i]) picked.push(shown[i].name);
    if (!picked.length) { playSnd(player, "fail"); say(player, T(player, "nonePicked")); openWhite(player); return; }
    openWhiteBulkConfirm(player, picked);
  });
}

function openWhiteBulkConfirm(player, picked) {
  CUR_PLAYER = player;
  if (!can(player, "wl")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const f = new ActionFormData();
  f.title(T(player, "bSelect"));
  let body = GRAY + fmt(T(player, "wBulkCount"), { n: picked.length }) + "\n\n" + GRAY + T(player, "dSelWhite") + "\n";
  for (const nm of picked) body += WHITE + nm + "\n";
  body += "\n" + WHITE + T(player, "wSure");
  f.body(body);
  f.button(col("danger", player) + T(player, "bYes"), ICON.confirm);
  f.button(col("back", player) + T(player, "bNo"), ICON.cancel);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "wl")) return;
    if (r.selection !== 0) { openWhite(player); return; }
    for (const nm of picked) { dropWhite(nm); addLog(player.name, "white list remove", nm); }
    playSnd(player, "ok");
    say(player, fmt(T(player, "bulkDone"), { n: picked.length }));
    sayWho(player, picked);
    openWhite(player);
  });
}

function openWhiteAdd(player) {
  CUR_PLAYER = player;
  if (!can(player, "wl")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const online = onlineList();
  const names = [T(player, "noneOpt")].concat(online.map(function (x) { return x.name; }));
  const f = new ModalFormData();
  f.title(T(player, "bAddWhite"));
  f.dropdown(WHITE + T(player, "fldOnline"), names, { defaultValueIndex: 0 });
  f.textField(WHITE + T(player, "fldName"), "");
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "wl")) return;
    const vals = r.formValues || [];
    const pickIdx = typeof vals[0] === "number" ? vals[0] : 0;
    const typed = cleanName(vals[1]);
    const picked = pickIdx > 0 ? online[pickIdx - 1] : null;
    const targetName = typed || (picked ? picked.name : "");
    if (!targetName) { playSnd(player, "fail"); say(player, T(player, "needTarget")); openWhite(player); return; }
    /* A moderator must not be able to exempt themselves or another moderator:
       the white list outranks the filter, so that would let them say anything. */
    if (roleOf(player) !== "owner") {
      const selfKey = pkey(player.name);
      const tKey = pkey(targetName);
      const tOnline = findOnlineByName(targetName);
      const tRole = tOnline ? roleOf(tOnline) : (isAdminTarget(targetName) ? "admin" : (isOwnerTarget(targetName) ? "owner" : "none"));
      if (tKey === selfKey) { playSnd(player, "fail"); say(player, T(player, "noWhiteSelf")); openWhite(player); return; }
      if (tRole !== "none") { playSnd(player, "fail"); say(player, T(player, "noWhiteStaff")); openWhite(player); return; }
    }
    if (liveRec(targetName).mu) { playSnd(player, "fail"); say(player, T(player, "isMutedFirst")); openWhite(player); return; }
    if (isWhite(targetName)) { playSnd(player, "fail"); say(player, T(player, "alreadyWhite")); openWhite(player); return; }
    addWhite(targetName);
    addLog(player.name, "white list add", targetName);
    playSnd(player, "ok");
    say(player, T(player, "wordAdded") + targetName);
    openWhite(player);
  });
}

function openWhitePlayer(player, name) {
  CUR_PLAYER = player;
  const f = new ActionFormData();
  f.title(name);
  f.body(GRAY + T(player, "dWhite") + "\n\n" + GRAY + fmt(T(player, "stateLbl"), { s: WHITE + stateText(player, name) }));
  f.button(col("danger", player) + T(player, "bRemoveWhite"), ICON.trash);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (r.selection === 0) {
      if (!can(player, "wl")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); openWhitePlayer(player, name); return; }
      dropWhite(name);
      addLog(player.name, "white list remove", name);
      playSnd(player, "ok");
      say(player, T(player, "wordRemoved") + name);
      openWhite(player);
      return;
    }
    openWhite(player);
  });
}

/* ============ settings ============ */

/* Settings that belong to the player, not to the world. */
function openPersonal(player) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") return;
  const rec = prec(player.name, player.id);
  const f = new ActionFormData();
  f.title(T(player, "setPersonal"));
  f.body(GRAY + T(player, "dPersonal"));
  f.button(PLAIN + fmt(T(player, "setLang"), { v: cval("num", rec.lang === "ar" ? "Arabic" : "English") }), ICON.globe);
  f.button(PLAIN + fmt(T(player, "setSounds"), { v: rec.snd === false ? cval("off", T(player, "off")) : cval("on", T(player, "on")) }), rec.snd === false ? ICON.speakerOff : ICON.speaker);
  f.button(PLAIN + T(player, "setColors"), ICON.pencil);
  f.button(PLAIN + fmt(T(player, "setNotify"), { v: rec.notify ? cval("on", T(player, "on")) : cval("off", T(player, "off")) }), rec.notify ? ICON.bell : ICON.bellOff);
  f.button(PLAIN + fmt(T(player, "setGroupNotify"), { v: rec.gnot ? cval("on", T(player, "on")) : cval("off", T(player, "off")) }), rec.gnot ? ICON.bell : ICON.bellOff);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (r.selection === 0) { wrec(player.name, { lang: rec.lang === "ar" ? "en" : "ar" }, player.id); openPersonal(player); return; }
    if (r.selection === 1) { wrec(player.name, { snd: rec.snd === false }, player.id); openPersonal(player); return; }
    if (r.selection === 2) { openColors(player); return; }
    if (r.selection === 3) {
      /* Grouping with no notifications is a switch that does nothing, so
         turning the notifications off turns the grouping off with them. */
      const next = !rec.notify;
      wrec(player.name, next ? { notify: true } : { notify: false, gnot: false }, player.id);
      openPersonal(player);
      return;
    }
    if (r.selection === 4) { openGroupNotify(player); return; }
    openSettings(player);
  });
}

/* The grouped-notifications switch gets its own screen: the point of the
   switch is not obvious from its name, so tapping it explains it first. */
function openGroupNotify(player) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") return;
  const rec = prec(player.name, player.id);
  const f = new ActionFormData();
  f.title(T(player, "setGroupNotifyTitle"));
  f.body(GRAY + T(player, "dGroupNotify") + "\n\n" + GRAY + fmt(T(player, "setGroupNotify"), { v: rec.gnot ? cval("on", T(player, "on")) : cval("off", T(player, "off")) }));
  f.button((rec.gnot ? col("on", player) : PLAIN) + T(player, rec.gnot ? "bGroupOff" : "bGroupOn"), rec.gnot ? ICON.bell : ICON.bellOff);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (r.selection === 0) {
      const cur = prec(player.name, player.id);
      /* Grouping needs the notifications it groups, so it turns them on. */
      wrec(player.name, cur.gnot ? { gnot: false } : { gnot: true, notify: true }, player.id);
      playSnd(player, "ok");
      openGroupNotify(player);
      return;
    }
    openPersonal(player);
  });
}

function openPickClean(player) {
  CUR_PLAYER = player;
  if (roleOf(player) !== "owner") { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const set = settings();
  const opts = [7, 14, 30, 60, 90, 180, 0];
  const f = new ActionFormData();
  f.title(T(player, "setClean").replace("{v}", "").trim());
  f.body(GRAY + T(player, "cleanPick"));
  for (const d of opts) f.button(PLAIN + cleanDaysText(player, d));
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permitOwner(player)) return;
    if (r.selection >= opts.length) { openSettings(player); return; }
    const s2 = settings();
    s2.cleanDays = opts[r.selection];
    saveSettings(s2, player);
    addLog(player.name, "cleanup days", String(s2.cleanDays));
    openSettings(player);
  });
}

function openCleanConfirm(player) {
  CUR_PLAYER = player;
  if (roleOf(player) !== "owner") { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const keys = cleanCandidates();
  if (!keys.length) { say(player, T(player, "cleanNone")); openInfo(player); return; }
  const f = new ActionFormData();
  f.title(T(player, "bClean"));
  f.body(GRAY + fmt(T(player, "cleanConfirmBody"), { n: keys.length }));
  f.button(col("danger", player) + T(player, "bYes"), ICON.confirm);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permitOwner(player)) return;
    if (r.selection !== 0) { openInfo(player); return; }
    const all = allPlayers();
    for (const k of keys) delete all[k];
    savePlayers(all);
    addLog(player.name, "cleanup players", String(keys.length));
    say(player, fmt(T(player, "cleanDone"), { n: keys.length }));
    openInfo(player);
  });
}

function openSettings(player) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") return;
  const set = settings();
  const rec = prec(player.name);
  const acts = [];
  const f = new ActionFormData();
  f.title(T(player, "bSettings"));
  f.body(GRAY + T(player, "dSettings"));
  f.button(PLAIN + T(player, "setPersonal"), ICON.globe);
  acts.push("personal");
  if (can(player, "sfilter")) {
    f.button(PLAIN + fmt(T(player, "setFilter"), { v: set.filter ? cval("on", T(player, "on")) : cval("off", T(player, "off")) }), set.filter ? ICON.power : ICON.powerOff);
    acts.push("filter");
  }
  if (can(player, "swarn")) {
    f.button(PLAIN + fmt(T(player, "setWarn"), { v: cval("num", set.warnLimit) }), ICON.bell);
    acts.push("warn");
  }
  if (can(player, "swarntext")) { f.button(PLAIN + T(player, "setWarnText"), ICON.text); acts.push("warntext"); }
  if (can(player, "smutetext")) { f.button(PLAIN + T(player, "setMuteText"), ICON.text); acts.push("mutetext"); }
  if (can(player, "swarn")) {
    f.button(PLAIN + fmt(T(player, "setReset"), { v: cval("time", resetLabel(player, set.resetMin)) }), ICON.clock);
    acts.push("reset");
  }
  if (can(player, "sdur")) {
    f.button(PLAIN + fmt(T(player, "setDur"), { v: cval("time", durText(set.muteMin * 60000)) }), ICON.clock);
    acts.push("dur");
  }
  if (roleOf(player) === "owner") {
    f.button(PLAIN + fmt(T(player, "setClean"), { v: cval("time", cleanDaysText(player, set.cleanDays)) }), ICON.clock);
    acts.push("clean");
  }
  if (can(player, "sexempt")) {
    f.button(PLAIN + fmt(T(player, "setExempt"), { v: set.exempt ? cval("on", T(player, "on")) : cval("off", T(player, "off")) }), set.exempt ? ICON.white : ICON.whiteOff);
    acts.push("exempt");
  }
  if (can(player, "add")) { f.button(col("add", player) + T(player, "setBulk"), ICON.text); acts.push("bulk"); }
  if (can(player, "wordwarn")) { f.button(PLAIN + T(player, "bWordWarnReset"), ICON.refresh); acts.push("wwreset"); }
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  acts.push("back");
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const a = acts[r.selection];
    if (a === "back" || !a) { openMain(player); return; }
    const NEED = { filter: "sfilter", warn: "swarn", warntext: "swarntext", mutetext: "smutetext", reset: "swarn", dur: "sdur", exempt: "sexempt", bulk: "add", wwreset: "wordwarn" };
    if (NEED[a] && !can(player, NEED[a])) { playSnd(player, "fail"); say(player, T(player, "noPerm")); openSettings(player); return; }
    if (a === "personal") { openPersonal(player); return; }
    if (a === "filter") { const s2 = settings(); s2.filter = !s2.filter; saveSettings(s2, player); addLog(player.name, "filter " + (s2.filter ? "on" : "off"), ""); openSettings(player); return; }
    if (a === "exempt") { const s2 = settings(); s2.exempt = !s2.exempt; saveSettings(s2, player); openSettings(player); return; }
    if (a === "warn") { openPickNum(player); return; }
    if (a === "reset") { openPickReset(player); return; }
    if (a === "dur") { openPickDur(player); return; }
    if (a === "clean") { openPickClean(player); return; }
    if (a === "warntext") { openTextEdit(player, "warn"); return; }
    if (a === "mutetext") { openTextEdit(player, "mute"); return; }
    if (a === "wwreset") { openWordWarnReset(player); return; }
    if (a === "bulk") { openBulk(player); return; }
  });
}

/* ============ colours ============ */

const COLOR_ROWS = [
  { key: "add", lbl: "colAdd" },
  { key: "back", lbl: "colBack" },
  { key: "danger", lbl: "colDanger" },
  { key: "on", lbl: "colOn" },
  { key: "off", lbl: "colOff" },
  { key: "time", lbl: "colTime" },
  { key: "num", lbl: "colNum" }
];

function openColors(player) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") return;
  const f = new ActionFormData();
  f.title(T(player, "setColors"));
  f.body(GRAY + T(player, "pickColor"));
  for (const row of COLOR_ROWS) {
    f.button(PLAIN + T(player, row.lbl) + GRAY + "  " + col(row.key, player) + "Aa", ICON.pencil);
  }
  f.button(col("danger", player) + T(player, "colorsReset"), ICON.refresh);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const sel = r.selection;
    if (sel < COLOR_ROWS.length) { openPickColor(player, COLOR_ROWS[sel].key); return; }
    if (sel === COLOR_ROWS.length) {
      wrec(player.name, { col: {} }, player.id);
      addLog(player.name, "reset colours", "");
      openColors(player);
      return;
    }
    openPersonal(player);
  });
}

function openPickColor(player, key) {
  CUR_PLAYER = player;
  const f = new ActionFormData();
  f.title(T(player, "setColors"));
  const mine = ownColors(player);
  const cur = settings();
  const curCode = (mine && mine[key]) || (cur.colors && cur.colors[key]) || DEF_COLORS[key] || "\u00a7f";
  f.body(GRAY + T(player, "colPreview") + ": " + curCode + BOLD + "Aa");
  for (const pal of PALETTE) {
    f.button(pal.c + BOLD + (langOf(player) === 1 ? pal.ar : pal.en), ICON.pencil);
  }
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (r.selection >= PALETTE.length) { openColors(player); return; }
    const mine = Object.assign({}, ownColors(player) || {});
    mine[key] = PALETTE[r.selection].c;
    wrec(player.name, { col: mine }, player.id);
    addLog(player.name, "colour " + key, PALETTE[r.selection].en);
    openColors(player);
  });
}

function resetLabel(player, min) {
  CUR_PLAYER = player;
  if (!min || min <= 0) return T(player, "rNever");
  if (min === 1440) return T(player, "rDay");
  if (min === 10080) return T(player, "rWeek");
  if (min === 43200) return T(player, "rMonth");
  return durText(min * 60000);
}

function openPickNum(player) {
  CUR_PLAYER = player;
  if (!can(player, "swarn")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const set = settings();
  const opts = ["1", "2", "3", "4", "5", "10"];
  const f = new ActionFormData();
  f.title(fmt(T(player, "setWarn"), { v: set.warnLimit }));
  f.body(GRAY + fmt(T(player, "setWarn"), { v: cval("num", set.warnLimit) }));
  for (const o of opts) f.button(PLAIN + o);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "swarn")) return;
    if (r.selection >= opts.length) { openSettings(player); return; }
    const s = settings();
    s.warnLimit = parseInt(opts[r.selection], 10);
    saveSettings(s, player);
    addLog(player.name, "warn limit", String(s.warnLimit));
    openSettings(player);
  });
}

function openPickReset(player) {
  CUR_PLAYER = player;
  if (!can(player, "swarn")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const set = settings();
  const opts = [
    { min: 1440, key: "rDay" },
    { min: 10080, key: "rWeek" },
    { min: 43200, key: "rMonth" },
    { min: -2, key: "rCustom" },
    { min: 0, key: "rNever" }
  ];
  const f = new ActionFormData();
  f.title(fmt(T(player, "setReset"), { v: resetLabel(player, set.resetMin) }));
  f.body(GRAY + fmt(T(player, "setReset"), { v: cval("time", resetLabel(player, set.resetMin)) }));
  for (const o of opts) f.button(PLAIN + T(player, o.key), ICON.clock);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "swarn")) return;
    if (r.selection >= opts.length) { openSettings(player); return; }
    const pick = opts[r.selection];
    if (pick.min === -2) { openCustomReset(player); return; }
    const s = settings();
    s.resetMin = pick.min;
    saveSettings(s, player);
    addLog(player.name, "warning reset", resetLabel(player, s.resetMin));
    openSettings(player);
  });
}

function openCustomReset(player) {
  CUR_PLAYER = player;
  if (!can(player, "swarn")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const f = new ModalFormData();
  f.title(T(player, "rCustom"));
  f.textField(WHITE + T(player, "fldDur"), "");
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "swarn")) return;
    const vals = r.formValues || [];
    const min = parseDur(String(vals[0] || ""));
    if (min === null) { playSnd(player, "fail"); say(player, T(player, "badDur")); openCustomReset(player); return; }
    const capped = Math.min(min, MAX_MUTE_MIN);
    const s = settings();
    s.resetMin = capped;
    saveSettings(s, player);
    addLog(player.name, "warning reset", durText(capped * 60000));
    playSnd(player, "ok");
    say(player, T(player, "saved"));
    openSettings(player);
  });
}

function openPickDur(player) {
  CUR_PLAYER = player;
  if (!can(player, "sdur")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const set = settings();
  const opts = [5, 30, 60, 1440];
  const f = new ActionFormData();
  f.title(fmt(T(player, "setDur"), { v: durText(set.muteMin * 60000) }));
  f.body(GRAY + fmt(T(player, "setDur"), { v: cval("time", durText(set.muteMin * 60000)) }));
  for (const o of opts) f.button(PLAIN + durText(o * 60000), ICON.clock);
  f.button(PLAIN + T(player, "dCustom"), ICON.clock);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "sdur")) return;
    const sel = r.selection;
    if (sel >= opts.length + 1) { openSettings(player); return; }
    if (sel === opts.length) { openCustomDur(player); return; }
    const s = settings();
    s.muteMin = opts[sel];
    saveSettings(s, player);
    addLog(player.name, "mute duration", durText(s.muteMin * 60000));
    openSettings(player);
  });
}

function openCustomDur(player) {
  CUR_PLAYER = player;
  if (!can(player, "sdur")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const f = new ModalFormData();
  f.title(T(player, "dCustom"));
  f.textField(WHITE + T(player, "fldDur"), "");
  f.submitButton(PLAIN + T(player, "bSubmit"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "sdur")) return;
    const vals = r.formValues || [];
    const min = parseDur(String(vals[0] || ""));
    if (min === null) { playSnd(player, "fail"); say(player, T(player, "badDur")); openCustomDur(player); return; }
    const capped = Math.min(min, MAX_MUTE_MIN);
    const s = settings();
    s.muteMin = capped;
    saveSettings(s, player);
    addLog(player.name, "mute duration", durText(capped * 60000));
    playSnd(player, "ok");
    say(player, T(player, "saved"));
    openSettings(player);
  });
}

function openTextEdit(player, which) {
  CUR_PLAYER = player;
  if (!can(player, which === "warn" ? "swarntext" : "smutetext")) { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const set = settings();
  const f = new ModalFormData();
  f.title(T(player, which === "warn" ? "setWarnText" : "setMuteText"));
  f.textField(WHITE + T(player, "fldWarnEn"), "", { defaultValue: which === "warn" ? set.warnEn : set.muteEn });
  f.textField(WHITE + T(player, "fldWarnAr"), "", { defaultValue: which === "warn" ? set.warnAr : set.muteAr });
  f.submitButton(PLAIN + T(player, "bSave"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, which === "warn" ? "swarntext" : "smutetext")) return;
    const vals = r.formValues || [];
    const en = String(vals[0] === undefined || vals[0] === null ? "" : vals[0]);
    const ar = String(vals[1] === undefined || vals[1] === null ? "" : vals[1]);
    const s = settings();
    if (which === "warn") { if (en.trim()) s.warnEn = en; if (ar.trim()) s.warnAr = ar; }
    else { if (en.trim()) s.muteEn = en; if (ar.trim()) s.muteAr = ar; }
    saveSettings(s, player);
    addLog(player.name, which === "warn" ? "warning text" : "mute text", "");
    say(player, T(player, "saved"));
    openSettings(player);
  });
}

function openBulk(player) {
  CUR_PLAYER = player;
  if (!can(player, "add")) { say(player, T(player, "noPerm")); return; }
  const f = new ModalFormData();
  f.title(T(player, "setBulk"));
  f.textField(WHITE + T(player, "fldBulk"), "");
  f.submitButton(PLAIN + T(player, "bAdd"));
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permit(player, "add")) return;
    const vals = r.formValues || [];
    const raw = String(vals[0] || "");
    const parts = raw.split(/[\n,;]+/);
    const list = getWords();
    const have = new Set(list.map(function (x) { return x.n; }));
    let added = 0, shortN = 0, dup = 0, skipped = 0;
    for (const part of parts) {
      if (added >= MAX_IMPORT) { skipped++; continue; }
      const w = String(part).trim();
      if (!w) continue;
      if (w.length > MAX_WORD_LEN) { skipped++; continue; }
      const n = clean(w);
      if (!n) continue;
      if (have.has(n)) { dup++; continue; }
      have.add(n);
      list.push({ r: w, n: n, m: 0, h: 0, l: 0 });
      added++;
      if (shortWord(n)) shortN++;
    }
    if (added) {
      saveWords(list);
      addLog(player.name, "bulk add", String(added));
      say(player, T(player, "wordAdded") + added);
      if (shortN || dup || skipped) {
        say(player, fmt(T(player, "importDone"), { n: added, d: dup, s: shortN }) +
                     (skipped ? " " + fmt(T(player, "importSkip"), { k: skipped }) : ""));
      }
    } else {
      say(player, dup ? T(player, "wordExists") : T(player, "wordEmpty"));
    }
    openSettings(player);
  });
}

/* ============ log ============ */

function openLog(player, page) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") return;
  const isOwner = roleOf(player) === "owner";
  const l = getLog();
  const pages = Math.max(1, Math.ceil(l.length / LOG_PAGE));
  const p = Math.min(Math.max(0, page), pages - 1);
  const start = p * LOG_PAGE;
  const slice = l.slice(start, start + LOG_PAGE);
  const f = new ActionFormData();
  f.title(T(player, "bLog") + "  " + (p + 1) + "/" + pages);
  let body = GRAY + T(player, "dLog") + "\n\n";
  if (!l.length) body += GRAY + T(player, "logEmpty");
  else {
    for (const e of slice) {
      body += GRAY + fmtTime(e.t) + " " + WHITE + e.by + GRAY + " " + e.a + (e.g ? " " + WHITE + e.g : "") + "\n";
    }
  }
  f.body(body);
  const acts = [];
  if (p + 1 < pages) { f.button(PLAIN + T(player, "bNext"), ICON.next); acts.push("next"); }
  if (p > 0) { f.button(PLAIN + T(player, "bPrev"), ICON.back); acts.push("prev"); }
  f.button(PLAIN + T(player, "bWordLog"), ICON.words); acts.push("wordlog");
  if (isOwner) { f.button(col("danger", player) + T(player, "bResetLog"), ICON.refresh); acts.push("reset"); }
  f.button(col("back", player) + T(player, "bBack"), ICON.back); acts.push("back");
  open(f, player).then(function (r) {
    if (r.canceled) return;
    const a = acts[r.selection];
    if (a === "next") { openLog(player, p + 1); return; }
    if (a === "prev") { openLog(player, p - 1); return; }
    if (a === "wordlog") { openWordLog(player); return; }
    if (a === "reset") { openConfirmResetLog(player); return; }
    openMain(player);
  });
}

function openWordLog(player) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") return;
  const a = getBlockLog();
  const f = new ActionFormData();
  f.title(T(player, "bWordLog"));
  let body = GRAY + T(player, "dWordLog") + "\n\n";
  if (!a.length) body += GRAY + T(player, "wordLogEmpty");
  else {
    for (const e of a) {
      body += GRAY + fmtTime(e.t) + "  " + WHITE + e.p + GRAY + "  " + RED + e.w + "\n";
    }
  }
  f.body(body);
  f.button(col("back", player) + T(player, "bBack"), ICON.back);
  open(f, player).then(function () { openLog(player, 0); });
}

function openConfirmResetLog(player) {
  CUR_PLAYER = player;
  if (roleOf(player) !== "owner") { playSnd(player, "fail"); say(player, T(player, "noPerm")); return; }
  const f = new ActionFormData();
  f.title(T(player, "bResetLog"));
  f.body("\u00a7f\u00a7l" + T(player, "wResetLog") + "\n\n" + WHITE + T(player, "wSure"));
  f.button(col("danger", player) + T(player, "bYes"), ICON.confirm);
  f.button(col("back", player) + T(player, "bNo"), ICON.cancel);
  open(f, player).then(function (r) {
    if (r.canceled) return;
    if (!permitOwner(player)) return;
    if (r.selection === 0) {
      jset(K_LOG, []);
      addLog(player.name, "reset log", "");
      playSnd(player, "ok");
      say(player, T(player, "logReset"));
      openLog(player, 0);
      return;
    }
    openLog(player, 0);
  });
}

/* ============ item ============ */

const lastOpen = {};

function guardOpen(player) {
  CUR_PLAYER = player;
  if (!player) return;
  const now = Date.now();
  const id = player.id || player.name;
  /* Using the item proves no screen is covering the game, so any form we still
     think is open was abandoned (a back-button close never resolves its
     promise). Clear it and carry on instead of locking the panel. */
  if (formDepth[id] > 0) {
    formDepth[id] = 0;
    openChain[id] = null;
    chainSince[id] = 0;
    lastFormClose[id] = 0;
  }
  if (lastOpen[id] && now - lastOpen[id] < OPEN_GUARD_MS) return;
  lastOpen[id] = now;
  openMain(player);
}

migrateWordsOnce();

system.beforeEvents.startup.subscribe(function (ev) {
  try {
    ev.itemComponentRegistry.registerCustomComponent(COMPONENT_ID, {
      onUse: function (event) {
        const p = event.source;
        system.run(function () { guardOpen(p); });
      }
    });
  } catch (e) {}
});

world.afterEvents.itemUse.subscribe(function (ev) {
  try {
    if (!ev.itemStack || ev.itemStack.typeId !== ITEM_ID) return;
    const p = ev.source;
    system.run(function () { guardOpen(p); });
  } catch (e) {}
});

/* ============ tag watcher ============ */

const knownRole = {};

system.runInterval(function () { quiet(function () {
  let all = [];
  try { all = world.getAllPlayers(); } catch (e) { return; }
  for (const p of all) {
    let r = "none";
    try { r = roleOf(p); } catch (e) { continue; }
    if (r === "owner") rememberOwner(p);
    if (r === "admin") { try { adminRec(p.name, p.id); } catch (e) {} }
    const prev = knownRole[p.id];
    if (prev === undefined) { knownRole[p.id] = r; continue; }
    if (prev !== r) {
      knownRole[p.id] = r;
      if (r === "owner") { playSnd(p, "owner"); say(p, T(p, "nowOwnerMsg")); }
      else if (r === "admin") { playSnd(p, "admin"); say(p, T(p, "nowAdminMsg")); }
      else if (prev === "owner" || prev === "admin") { playSnd(p, "fail"); say(p, T(p, "revokedJoin")); }
      if (prev === "owner" && r !== "owner") {
        const ow = getOwners();
        const kept = ow.filter(function (e) { return !(e && ((e.i && e.i === p.id) || pkey(e.n || "") === pkey(p.name))); });
        if (kept.length !== ow.length) jsets(K_OWNERS, kept);
      }
      if (prev === "admin" && r !== "admin") {
        const st = getAdmins();
        let hit = false;
        for (const k in st) {
          if (st[k] && (st[k].id === p.id || pkey(st[k].name || k) === pkey(p.name))) { delete st[k]; hit = true; }
        }
        if (hit) saveAdmins(st);
      }
    }
  }
}); }, 1);

/* ============ join ============ */

world.afterEvents.playerSpawn.subscribe(function (ev) {
  if (!ev.initialSpawn) return;
  const p = ev.player;
  const k = pkey(p.name);

  const rev = getRevoke();
  if (rev.indexOf(k) >= 0) {
    try { p.removeTag("admin"); } catch (e) {}
    const store = getAdmins();
    delete store[k];
    saveAdmins(store);
    jset(K_REVOKE, rev.filter(function (x) { return x !== k; }));
    addLog("system", "revoke applied", p.name);
    say(p, T(p, "revokedJoin"));
  }

  const og = getOwnerGrant();
  const ogk = pkey(p.name);
  const ogHit = og.filter(function (x) { return x.n === ogk; })[0];
  if (ogHit) {
    jset(K_OWNERGRANT, og.filter(function (x) { return x.n !== ogk; }));
    if (Date.now() - ogHit.t < GRANT_TTL_MS) {
      try { p.addTag("owner"); } catch (e) {}
      rememberOwner(p);
      addLog("system", "owner grant applied", p.name);
      say(p, T(p, "nowOwnerMsg"));
    } else {
      addLog("system", "owner grant expired", p.name);
    }
  }

  const grant = getGrant();
  const gk = pkey(p.name);
  const gHit = grant.filter(function (x) { return x.n === gk; })[0];
  if (gHit) {
    jset(K_GRANT, grant.filter(function (x) { return x.n !== gk; }));
    if (Date.now() - gHit.t < GRANT_TTL_MS) {
      try { p.addTag("admin"); } catch (e) {}
      addLog("system", "admin grant applied", p.name);
      say(p, T(p, "nowAdmin"));
    } else {
      addLog("system", "admin grant expired", p.name);
    }
  }

  const back = prec(p.name, p.id);
  if (back.me) { say(p, T(p, "muteEnded")); wrec(p.name, { me: 0 }, p.id); }

  const role = roleOf(p);
  const store2 = getAdmins();
  if (role === "none") {
    let touched = false;
    for (const id in store2) {
      const a = store2[id];
      if (!a || typeof a !== "object") { delete store2[id]; touched = true; continue; }
      if (pkey(a.name || id) === k) { delete store2[id]; touched = true; }
    }
    if (touched) saveAdmins(store2);
  } else {
    let touched = false;
    for (const id in store2) {
      const a = store2[id];
      if (!a || typeof a !== "object") { delete store2[id]; touched = true; continue; }
      if (a.name !== p.name && pkey(a.name || id) === k) {
        a.name = p.name;
        touched = true;
      }
    }
    if (touched) saveAdmins(store2);
  }

  liveRec(p.name, p.id);
  touchPlayer(p.name, p.id);
  if (role !== "owner") {
    const ow = getOwners();
    const kk = pkey(p.name);
    const kept = ow.filter(function (e) { return e && pkey(e.n || "") !== kk; });
    if (kept.length !== ow.length) jsets(K_OWNERS, kept);
  }
  cleanupPlayers();
  if (role !== "none") {
    const st0 = settings();
    let why = "";
    if (!st0.filter) why = T(p, "skipOff");
    else if (isWhite(p.name, p.id)) why = T(p, "skipWhite");
    else if (st0.exempt) why = T(p, "skipExempt");
    say(p, fmt(T(p, "panelReady"), {
    c: CHAT_OK ? cval("on", T(p, "on")) : cval("off", T(p, "off")),
    r: cval("num", role)
  }) + (why ? " " + GRAY + "(" + why + ")" : ""));
  }
});

system.runInterval(function () { cleanupPlayers(); }, 72000);

/* A mute that runs out is cleared and the player is told once. */
function sweepMutes() {
  const all = allPlayers();
  const now = Date.now();
  let touched = false;
  for (const k in all) {
    const rec = all[k];
    if (!rec || typeof rec !== "object") continue;
    const mu = Number(rec.mu) || 0;
    if (mu > 0 && mu <= now) {
      rec.mu = 0;
      rec.mb = "";
      rec.mt = 0;
      rec.mr = "";
      rec.me = 1;                  /* still owes them the "mute is over" line */
      touched = true;
    }
    if (rec.me) {
      const p = findOnlineByName(rec.n || "");
      if (p) { say(p, T(p, "muteEnded")); rec.me = 0; touched = true; }
    }
  }
  if (touched) savePlayers(all);
}

system.runInterval(function () { quiet(sweepMutes); }, 40);
system.runInterval(function () { quiet(flushGrouped); }, 20);

/* ============ chat ============ */

/* ---- grouped admin notifications ----
   Per admin, the alerts of one burst become one line. The buffer lives in
   memory only: a world reload loses at most the last few seconds of alerts,
   and the block log still has every message. */
const GN_WINDOW_MS = 5000;
let GN_BUF = {};

function notifyAdmins(target, word) {
  let all = [];
  try { all = world.getAllPlayers(); } catch (e) { return; }
  const now = Date.now();
  for (const a of all) {
    if (roleOf(a) === "none") continue;
    const rec = prec(a.name, a.id);
    if (!rec.notify) continue;
    if (!rec.gnot) { say(a, fmt(T(a, "blocked"), { p: target.name, w: word })); continue; }
    const key = a.id || a.name;
    let slot = GN_BUF[key];
    if (!slot) { slot = { name: a.name, t: now, players: {}, word: word }; GN_BUF[key] = slot; }
    slot.word = word;
    const pn = String(target.name);
    slot.players[pn] = (slot.players[pn] || 0) + 1;
  }
}

function flushGrouped() {
  const now = Date.now();
  for (const key in GN_BUF) {
    const slot = GN_BUF[key];
    if (!slot) { delete GN_BUF[key]; continue; }
    if ((now - slot.t) < GN_WINDOW_MS) continue;
    delete GN_BUF[key];
    const a = findOnlineById(key) || findOnlineByName(slot.name);
    if (!a) continue;
    const rec = prec(a.name, a.id);
    /* Switched off while the burst was still open: say nothing. */
    if (!rec.notify || !rec.gnot) continue;
    let total = 0;
    const parts = [];
    for (const pn in slot.players) {
      total += slot.players[pn];
      parts.push(pn + " " + slot.players[pn]);
    }
    if (!total) continue;
    say(a, fmt(T(a, "gNotif"), { n: total, who: parts.join(", "), w: slot.word }));
  }
}

function escalate(player, word, threshold) {
  CUR_PLAYER = player;
  const set = settings();
  const rec = liveRec(player.name, player.id);

  const limit = threshold;
  /* A word set to zero mutes on the first hit, and the player is never told
     which word it was: no warning line, and the mute line leaves the word out
     too. The moderator log still has it. */
  if (limit === 0) {
    const after = applyMute(player.name, 0, "system", "", word, { auto: true, hideWord: true });
    if (!after || after.err) {
      /* Nobody the add-on mutes. The message is still blocked and logged. */
      return { muted: false, n: 0, limit: 0, silent: true };
    }
    wrec(player.name, { s: 0, lw: Date.now() }, player.id);
    addLog("system", "auto mute", player.name);
    const label0 = after.mu === -1 ? T(player, "permanent") : durText(after.mu - Date.now());
    return { muted: true, label: label0, silent: true };
  }
  const strikes = (rec.s || 0) + 1;
  if (strikes >= limit) {
    /* The mute is tried before the warnings are cleared. If the mute is
       refused, wiping the count would restart the player at zero and they
       would never be muted at all. */
    const after = applyMute(player.name, 0, "system", "", word, { auto: true });
    if (!after || after.err) {
      /* Someone the add-on will never mute, an owner or a moderator. They get
         the same warning as anyone else; the count just stops at the limit
         instead of climbing, and nothing tells them a mute was refused. */
      wrec(player.name, { s: limit, lw: Date.now() }, player.id);
      return { muted: false, n: limit, limit: limit };
    }
    wrec(player.name, { s: 0, lw: Date.now() }, player.id);
    const label = after.mu === -1 ? T(player, "permanent") : durText(after.mu - Date.now());
    addLog("system", "auto mute", player.name);
    return { muted: true, label: label };
  }
  wrec(player.name, { s: strikes, lw: Date.now() }, player.id);
  return { muted: false, n: strikes, limit: limit };
}

/* A word so short or so common that adding it blocks ordinary talk. */
const COMMON_WORDS = ["ال", "في", "من", "على", "عن", "ان", "أن", "هو", "هي", "ما", "لا", "a", "i", "is", "it", "me", "my", "to", "of", "in", "on", "the", "and", "you", "we"];

function shortWord(n) {
  const t = String(n || "");
  if (t.length < 3) return true;
  return COMMON_WORDS.indexOf(t) >= 0;
}

function handleCommand(player, message) {
  CUR_PLAYER = player;
  if (roleOf(player) === "none") { say(player, T(player, "noTag")); return; }
  const parts = message.trim().split(/\s+/);
  const sub = (parts[1] || "").toLowerCase();
  const rest = parts.slice(2).join(" ").trim();
  const list = getWords();

  if (sub === "add") {
    if (!can(player, "add")) { say(player, T(player, "noPerm")); return; }
    addWordFlow(player, rest, 0, function () {});
    return;
  }
  if (sub === "remove") {
    if (!can(player, "remove")) { say(player, T(player, "noPerm")); return; }
    const n = clean(rest);
    let idx = -1;
    for (let i = 0; i < list.length; i++) if (list[i].n === n) { idx = i; break; }
    if (idx < 0) { say(player, T(player, "wordNotFound")); return; }
    const gone = list[idx].r;
    list.splice(idx, 1);
    saveWords(list);
    addLog(player.name, "remove word", gone);
    say(player, T(player, "wordRemoved") + gone);
    return;
  }
  if (sub === "list") {
    if (!list.length) { say(player, T(player, "noWords")); return; }
    say(player, GRAY + T(player, "wordsLbl") + ": " + WHITE + list.length);
    for (let i = 0; i < list.length; i++) say(player, WHITE + (i + 1) + ". " + list[i].r);
    return;
  }
  if (sub === "clear") {
    if (!can(player, "clear")) { say(player, T(player, "noPerm")); return; }
    saveWords([]);
    addLog(player.name, "clear list", "");
    say(player, T(player, "listCleared"));
    return;
  }
  if (sub === "mute") {
    if (!can(player, "mute")) { say(player, T(player, "noPerm")); return; }
    const target = findOnlineByName(rest);
    if (!target) { say(player, T(player, "noPlayer")); return; }
    const cm = applyMute(target.name, Math.max(1, settings().muteMin), player.name, "");
    if (!cm || cm.err) { say(player, muteErrText(player, cm)); return; }
    addLog(player.name, "mute", target.name);
    return;
  }
  if (sub === "unmute") {
    if (!can(player, "unmute")) { say(player, T(player, "noPerm")); return; }
    const target = rest ? findOnlineByName(rest) : player;
    if (!target) { say(player, T(player, "noPlayer")); return; }
    if (!liveRec(target.name).mu) { say(player, T(player, "notMuted")); return; }
    clearMute(target.name, player.name);
    addLog(player.name, "unmute", target.name);
    say(player, T(player, "unmutedOk") + target.name);
    return;
  }
  if (sub === "status") {
    const rec = liveRec(player.name);
    if (rec.mu) {
      const t = rec.mu === -1 ? T(player, "permanent") : durText(rec.mu - Date.now());
      say(player, "\u00a7c" + T(player, "stMuted") + " " + t);
    } else {
      say(player, "\u00a7e" + fmt(T(player, "warnCount"), { n: rec.s || 0, limit: settings().warnLimit }));
    }
    return;
  }
  if (sub === "panel") {
    say(player, T(player, "panelChatHint"));
    playSnd(player, "ok");
    openMain(player);
    return;
  }
  if (sub === "export") {
    const words = getWords();
    if (!words.length) { say(player, T(player, "noWords")); return; }
    let line = "";
    for (const w of words) {
      const piece = (line ? "," : "") + w.r;
      if (line.length + piece.length > 900) { say(player, WHITE + line); line = ""; }
      line += piece;
    }
    if (line) say(player, WHITE + line);
    addLog(player.name, "export words", String(words.length));
    return;
  }
  if (sub === "import") {
    if (!can(player, "add")) { say(player, T(player, "noPerm")); return; }
    const parts2 = rest.split(/[,\n]/);
    const words = getWords();
    const have = new Set();
    for (const w of words) { have.add(w.n); have.add(clean(w.r)); }
    let added = 0, shortN = 0, dup = 0, skipped = 0;
    for (const piece of parts2) {
      if (added >= MAX_IMPORT) { skipped++; continue; }
      const r = String(piece).trim();
      if (!r) continue;
      if (r.length > MAX_WORD_LEN) { skipped++; continue; }
      const n = clean(r);
      if (!n) continue;
      if (have.has(n)) { dup++; continue; }
      have.add(n);
      words.push({ r: r, n: n, m: 0, h: 0, l: 0 });
      added++;
      if (shortWord(n)) shortN++;
    }
    if (!added) { say(player, T(player, "importNone")); return; }
    saveWords(words);
    addLog(player.name, "import words", String(added));
    say(player, fmt(T(player, "importDone"), { n: added, s: shortN, d: dup }));
    return;
  }
  say(player, T(player, "cmdList"));
}

let CHAT_OK = false;

try {
  if (world.beforeEvents.chatSend) {
    world.beforeEvents.chatSend.subscribe(function (event) {
      const player = event.sender;
      const message = String(event.message);

      const lowMsg = message.trim().toLowerCase();
      if (lowMsg === "!cf" || lowMsg.indexOf("!cf ") === 0) {
        event.cancel = true;
        system.run(function () {
          handleCommand(player, message);
          reportSaveFail(player);
        });
        return;
      }

      const rec = liveRec(player.name, player.id);
      if (rec.mu) {
        event.cancel = true;
        const left = rec.mu === -1 ? T(player, "permanent") : durText(rec.mu - Date.now());
        system.run(function () {
          say(player, fmt(T(player, "mutedTry"), { t: left }));
          playSnd(player, "mute");
        });
        return;
      }

      const set = settings();
      if (!set.filter) return;
      if (isWhite(player.name, player.id)) return;
      if (set.exempt && roleOf(player) !== "none") return;

      const cleaned = clean(message);
      const matches = findAll(cleaned);
      if (!matches.length) return;
      const picked = pickWord(matches, set);

      event.cancel = true;
      system.run(function () {
        bumpBlocked();
        recordHits(matches);
        pushBlockLog(player.name, picked.word.r);
        const out = escalate(player, picked.word.r, picked.threshold);
        const cur = settings();
        if (out.muted) {
          /* applyMute already told the player */
        } else if (!out.silent) {
          playSnd(player, "warn");
          const tpl = langOf(player) === 1 ? cur.warnAr : cur.warnEn;
          say(player, fmt(tpl, { n: out.n, limit: out.limit, word: picked.word.r, left: Math.max(0, out.limit - out.n) }));
        }
        notifyAdmins(player, picked.word.r);
      });
    });
    CHAT_OK = true;
  }
} catch (err) {
  CHAT_OK = false;
}
