/** 中文品牌「煜知智能」，英文品牌「yuzhi」 */
export function brandName(locale: string) {
  return locale === "en" ? "yuzhi" : "煜知智能";
}

/**
 * 栏目 layout 的标题：概览页自身显示「栏目 | 品牌」，并为下级页面重新声明模板
 * （layout 返回字符串标题会覆盖上级 template，导致详情页丢失品牌后缀）
 */
export function sectionTitle(locale: string, title: string) {
  const brand = brandName(locale);
  return { absolute: `${title} | ${brand}`, template: `%s | ${brand}` };
}
