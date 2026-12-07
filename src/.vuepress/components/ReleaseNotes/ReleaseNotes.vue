<template>
  <div class="release-notes">
    <p v-if="status === 'loading'" class="release-notes-state">{{ texts.loading }}</p>

    <div v-else-if="status === 'error'" class="release-notes-state is-error">
      <p class="release-notes-state-title">{{ texts.error }}</p>
      <p class="release-notes-hint">{{ hintText }}</p>
      <p v-if="detail" class="release-notes-detail">{{ detail }}</p>
    </div>

    <template v-else>
      <p v-if="!groups.length" class="release-notes-state">{{ texts.empty }}</p>

      <nav v-if="groups.length > 1" class="release-notes-nav" :aria-label="texts.nav">
        <a
          v-for="group in groups"
          :key="group.key"
          class="release-notes-nav-item"
          :href="`#${group.id}`"
        >{{ group.title }}</a>
      </nav>

      <section v-for="group in groups" :key="group.key" class="release-notes-group">
        <!-- 文字必须包一层 span：站点全局是 *{font-family:var(--font-family)}，标题元素另吃
             以 Georgia 打头的衬线标题栈；markdown 标题的文字都在 .header-anchor 的 span 里，
             因此实际显示为无衬线。直接写文本节点会让「v4.3」这类拉丁字符变衬线，与别页不一致。 -->
        <h2 :id="group.id" class="release-notes-heading"><span>{{ group.title }}</span></h2>
        <ReleaseEntry
          v-for="release in group.releases"
          :key="`${release.version}@${release.date}`"
          :version="release.version"
          :date="release.date"
          :isLatest="release.isLatest"
          :defaultOpen="release.defaultOpen"
          :changes="release.changes"
          :colors="release.colors || colors"
        />
      </section>
    </template>
  </div>
</template>

<script setup>
/*
发布说明页主体：数据不在本组件也不在 markdown 里，而是打包后产物根目录下的
release-notes.<lang>.js（随 src/.vuepress/public 原样复制）。改那个文件、保存、刷新页面
即可更新发布说明，不需要重新构建。

为什么用 script 标签而不是 fetch：离线包用 file:// 直接打开，浏览器会拦掉 fetch 读本地
文件；script 标签不受此限制，在线版与离线版因此共用同一份实现。
加载、校验与数据整理都在 shared/release-notes.js，本组件只负责取数后渲染。

用法（在页面里）：

  <ReleaseNotes lang="zh" />

配置字段见 public/release-notes.zh.js 顶部的注释。
*/
import { computed, nextTick, onMounted, ref } from "vue";
import { usePageData } from "vuepress/client";
import ReleaseEntry from "../ReleaseEntry/ReleaseEntry.vue";
import {
  buildReleaseGroups,
  loadReleaseNotes,
  normalizeLang,
  releaseNotesFileName,
  resolveFromSiteRoot,
} from "../../shared/release-notes.js";

const props = defineProps({
  /** 语言，决定加载哪个配置文件：zh → release-notes.zh.js，其它取值按 zh 处理 */
  lang: {
    type: String,
    default: "zh",
  },
});

const TEXTS = {
  zh: {
    loading: "正在加载发布说明…",
    error: "发布说明数据加载失败。",
    empty: "暂无发布记录。",
    hint: (file) => `请确认产物根目录下存在 ${file}，并且保存为 UTF-8 编码的合法 JavaScript。`,
    nav: "版本导航",
  },
  en: {
    loading: "Loading release notes…",
    error: "Failed to load the release notes data.",
    empty: "No release records yet.",
    hint: (file) => `Make sure ${file} exists in the site root and is valid UTF-8 JavaScript.`,
    nav: "Version navigation",
  },
};

const page = usePageData();

const status = ref("loading");
const config = ref(null);
const detail = ref("");

const lang = computed(() => normalizeLang(props.lang));
const fileName = computed(() => releaseNotesFileName(lang.value));
const texts = computed(() => TEXTS[lang.value] || TEXTS.zh);
const hintText = computed(() => texts.value.hint(fileName.value));

const groups = computed(() =>
  buildReleaseGroups(
    config.value ? config.value.releases : [],
    config.value ? config.value.groupTitle : "",
  ),
);
const colors = computed(() => (config.value ? config.value.colors : undefined));

// 分组标题是挂载后才渲染的，浏览器在首帧找不到 #v4-3 这类目标，直接打开深链接不会滚动。
// 数据就绪后再补一次定位。
const scrollToHash = () => {
  const hash = (window.location.hash || "").replace(/^#/, "");
  if (!hash) return;

  let id = hash;
  try {
    id = decodeURIComponent(hash);
  } catch (error) {
    id = hash;
  }

  const target = document.getElementById(id) || document.getElementById(hash);
  if (target) {
    target.scrollIntoView();
  }
};

// 首屏（含构建期的 SSR）与客户端首次渲染都停在 loading 态，避免水合对不上；
// 数据在挂载后才取，取到再整体渲染
onMounted(() => {
  const url = resolveFromSiteRoot(fileName.value, page.value.path);
  loadReleaseNotes(fileName.value, url)
    .then((data) => {
      config.value = data;
      status.value = "ready";
      return nextTick(scrollToHash);
    })
    .catch((error) => {
      detail.value = error && error.message ? error.message : String(error);
      status.value = "error";
    });
});
</script>

<style scoped>
.release-notes-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 18px 0 6px;
  padding: 12px 14px;
  background: #fbfdff;
  border: 1px solid #e5eaf2;
  border-radius: 6px;
}

.release-notes-nav-item {
  display: inline-block;
  padding: 3px 10px;
  background: #ffffff;
  border: 1px solid #e1e8f2;
  border-radius: 999px;
  color: #3f6fb5;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
  text-decoration: none;
  transition: border-color 0.16s ease, color 0.16s ease;
}

.release-notes-nav-item:hover {
  border-color: #a9c4e8;
  color: #2d5b96;
}

.release-notes-heading {
  /* 与 markdown 标题保持一致：主题给标题锚点加了 font-weight:700，所以别页标题文字实际是粗体，
     动态渲染的标题不加这一条会比别页细一档 */
  font-weight: 700;

  /* 锚点跳转后标题别被顶部导航栏盖住 */
  scroll-margin-top: 90px;
}

.release-notes-state {
  margin: 18px 0;
  padding: 14px 16px;
  background: #fbfdff;
  border: 1px solid #e5eaf2;
  border-radius: 6px;
  color: #64748b;
  font-size: 14px;
  line-height: 1.7;
}

.release-notes-state.is-error {
  background: #fff8f6;
  border-color: #f5d5cd;
  color: #a2503f;
}

.release-notes-state-title {
  margin: 0;
  font-weight: 700;
}

.release-notes-hint,
.release-notes-detail {
  margin: 6px 0 0;
  font-size: 13px;
  line-height: 1.7;
}

.release-notes-detail {
  color: #b08379;
  font-family: "Berkeley Mono", ui-monospace, Menlo, Consolas, monospace;
}
</style>
