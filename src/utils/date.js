import { format, getISOWeek } from 'date-fns';
import { zhCN } from 'date-fns/locale';

/**
 * 将日期字符串或 Date 对象格式化为中文可读格式
 * @param {string|Date} date - 要格式化的日期
 * @returns {string} - 格式化后的日期字符串
 */
export function formatDate(date) {
  const dateObject = typeof date === 'string' ? new Date(date) : date;
  return format(dateObject, 'yyyy年M月d日', { locale: zhCN });
}

/**
 * 根据发布日期生成 ISO 周次标签
 * @param {string|Date} date - 日期
 * @returns {string} - 格式如 "第24周"
 */
export function formatWeek(date) {
  const dateObject = typeof date === 'string' ? new Date(date) : date;
  return `第${getISOWeek(dateObject)}周`;
}
