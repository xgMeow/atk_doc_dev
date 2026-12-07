// 发布说明的运行时数据整理与加载。
//
// 发布说明不再写在 markdown 里：页面只留标题与一个组件调用，条目由产物根目录下的
// release-notes.<lang>.js 提供，打包后改那个文件即可生效，不需要重新构建。
// 该文件是 script 标签加载的（不是 fetch），因为离线包用 file:// 打开，fetch 读本地
// 文件会被浏览器直接拦掉，而 script 标签在 file:// 下可以正常加载。
//
// 本模块只做校验、加载与数据整理（分组、排序、最新标记），不碰渲染，便于单独理解与改动。
// 渲染在 components/ReleaseNotes/ReleaseNotes.vue。

/** 支持的界面语言。页面里的 lang 写其它取值时按 zh 处理，避免去找一个不存在的文件。 */
export const RELEASE_NOTES_LANGS = ["zh", "en"];

/** 把页面传入的 lang 归一到受支持的语言。 */
export const normalizeLang = (lang) => (RELEASE_NOTES_LANGS.includes(lang) ? lang : "zh");

/** 配置文件在产物根目录下的文件名（随 public 目录原样复制）。 */
export const releaseNotesFileName = (lang) => `release-notes.${normalizeLang(lang)}.js`;

/** 数据文件约定的全局变量名，两种语言都写这一个。 */
export const RELEASE_NOTES_GLOBAL = "ATK_RELEASE_NOTES";

// 排序与「最新」判定都是字符串比较，月、日必须补零，否则 2026-6-5 会排在 2026-12-05 之后
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * 校验一条版本数据，返回问题说明；没问题时返回空串。
 * 只校验到「渲染不会炸」这一层：changes 里的分类与条目由 ReleaseEntry 自行容错。
 */
const checkRelease = (release, index) => {
  const position = `第 ${index + 1} 条`;
  if (!release || typeof release !== "object" || Array.isArray(release)) {
    return `${position}不是对象`;
  }
  if (typeof release.version !== "string" || !release.version) {
    return `${position}缺少 version`;
  }
  if (typeof release.date !== "string" || !DATE_PATTERN.test(release.date)) {
    return `${position}（${release.version}）的 date 应为补零的 YYYY-MM-DD`;
  }
  if (!Array.isArray(release.changes)) {
    return `${position}（${release.version}）的 changes 应为数组`;
  }
  return "";
};

/**
 * 把「相对站点根目录」的目标解析成当前页面可用的地址。
 * 离线包用 file:// 打开，绝对路径会指到磁盘根目录，因此必须按页面层数补 ../。
 * @param {string} target 站点根目录下的相对路径，如 release-notes.zh.js
 * @param {string} pagePath 当前页面的站点路径，取自 usePageData().path
 */
export const resolveFromSiteRoot = (target, pagePath) => {
  const rel = String(target || "").replace(/^\/+/, "");
  // pagePath 形如 /zh/（首页，落在 zh/index.html）或 /zh/发布说明/发布说明.html，
  // 目录层数按「路径里除文件名外的段数」算，以 / 结尾的没有文件名可扣
  const path = pagePath || "/";
  const segments = path.split("/").filter(Boolean);
  const depth = path.endsWith("/") ? segments.length : Math.max(segments.length - 1, 0);

  return "../".repeat(depth) + rel;
};

// 同一份配置在整个会话里只加载一次：中英两页互相跳转时不必重复取文件、重复解析。
// 必须放在模块级——组件每次挂载都是新实例，缓存放组件里等于没有缓存。
const loadedConfigs = new Map();

/**
 * 加载一份发布说明配置。
 * 失败不写进缓存（下次进入页面还能重试），并摘掉注入的 script 标签。
 * @param {string} file 配置文件名，如 release-notes.zh.js
 * @param {string} url 当前页面可用的地址，由 resolveFromSiteRoot 算得
 */
export const loadReleaseNotes = (file, url) => {
  if (loadedConfigs.has(file)) {
    return loadedConfigs.get(file);
  }

  const pending = new Promise((resolve, reject) => {
    // 注入前记下全局值：数据文件必须重新赋值。否则说明它没写到约定的变量上
    // （例如被改成 window.ATK_RELEASE_NOTES_ZH），此时读到的会是上一次加载另一种语言遗留的对象
    const previous = window[RELEASE_NOTES_GLOBAL];
    const script = document.createElement("script");

    const fail = (message) => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      reject(new Error(message));
    };

    script.src = url;
    script.async = true;
    script.onload = () => {
      const data = window[RELEASE_NOTES_GLOBAL];
      if (!data || data === previous || !Array.isArray(data.releases)) {
        fail(`${file} 里没有（重新）定义 window.${RELEASE_NOTES_GLOBAL}，或 releases 不是数组`);
        return;
      }
      for (let index = 0; index < data.releases.length; index++) {
        const problem = checkRelease(data.releases[index], index);
        if (problem) {
          fail(`${file} ${problem}`);
          return;
        }
      }
      resolve(data);
    };
    script.onerror = () => fail(`无法加载 ${url}`);

    document.head.appendChild(script);
  });

  loadedConfigs.set(file, pending);
  pending.catch(() => loadedConfigs.delete(file));
  return pending;
};

/** 版本号里的数字段：4.3.0-alpha1 → [4, 3, 0]，取不到时按 [0] 处理。 */
const numericVersion = (version) => {
  const matched = String(version || "").match(/^\d+(?:\.\d+)*/);
  return matched ? matched[0].split(".").map(Number) : [0];
};

/** 条目所属的版本分组：显式 group 优先，否则取版本号前两段（4.3.0-alpha1 → 4.3）。 */
export const groupKeyOf = (release) => {
  if (release && release.group) {
    return String(release.group);
  }
  const parts = numericVersion(release && release.version);
  return parts.length > 1 ? `${parts[0]}.${parts[1]}` : String(parts[0]);
};

/** 分组按版本号倒序（4.3 → 4.2 → … → 2.1）。 */
const compareGroupKeys = (a, b) => {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let index = 0; index < Math.max(pa.length, pb.length); index++) {
    const diff = (pb[index] || 0) - (pa[index] || 0);
    if (diff) {
      return diff;
    }
  }
  return 0;
};

/** 组内按日期倒序，同一天按版本号倒序（预发布版之后再排正式版）。 */
const compareReleases = (a, b) => {
  const dateA = String(a.date || "");
  const dateB = String(b.date || "");
  if (dateA !== dateB) {
    return dateA < dateB ? 1 : -1;
  }

  const partsA = numericVersion(a.version);
  const partsB = numericVersion(b.version);
  for (let index = 0; index < Math.max(partsA.length, partsB.length); index++) {
    const diff = (partsB[index] || 0) - (partsA[index] || 0);
    if (diff) {
      return diff;
    }
  }

  const versionA = String(a.version || "");
  const versionB = String(b.version || "");
  return versionA < versionB ? 1 : versionA > versionB ? -1 : 0;
};

/** 锚点 id：4.3 → v4-3，避开中文与点号。 */
const anchorIdOf = (groupKey) => `v${groupKey.replace(/\./g, "-")}`;

/** 取条目日期，缺失或类型不对时按空串处理，保证排序不会因为一条坏数据整体崩掉。 */
const dateOf = (release) => String((release && release.date) || "");

/**
 * 把条目数组整理成按分组展示的结构。
 * @param {Array} releases 配置里的 releases 数组
 * @param {string} groupTitle 分组标题模板，{group} 会被替换成分组号
 * @returns {Array<{key: string, id: string, title: string, releases: Array}>}
 */
export const buildReleaseGroups = (releases, groupTitle) => {
  const list = (Array.isArray(releases) ? releases : []).filter(
    (release) => release && typeof release === "object" && !Array.isArray(release),
  );
  const template = typeof groupTitle === "string" && groupTitle ? groupTitle : "v{group}";

  // 日期最大的一天视为最新：标「最新」并默认展开，同一天可以有多个版本
  const latestDate = list.reduce((max, release) => (dateOf(release) > max ? dateOf(release) : max), "");

  const buckets = new Map();
  list.forEach((release) => {
    const key = groupKeyOf(release);
    if (!buckets.has(key)) {
      buckets.set(key, []);
    }
    buckets.get(key).push(release);
  });

  return Array.from(buckets.keys())
    .sort(compareGroupKeys)
    .map((key) => ({
      key,
      id: anchorIdOf(key),
      title: template.replace(/\{group\}/g, key),
      releases: buckets
        .get(key)
        .slice()
        .sort(compareReleases)
        .map((release) => {
          const latest = dateOf(release) === latestDate;
          return {
            ...release,
            // 数据里显式写了就尊重它，没写才按日期判定
            isLatest: typeof release.isLatest === "boolean" ? release.isLatest : latest,
            defaultOpen: typeof release.defaultOpen === "boolean" ? release.defaultOpen : latest,
          };
        }),
    }));
};
