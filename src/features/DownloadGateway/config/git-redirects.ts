/**
 * GitHub Pages 静态承接站配置池
 * 用于老域内页静态 <a> 链接均匀分流与权重传递。
 * 日后轮换新 Git 站只需更新此数组并重新构建即可。
 */
export const GIT_REDIRECT_SITES = [
    'https://barrettsusan749.github.io/ouyi/',
    'https://brownkevin107.github.io/ouyi/',
    'https://chapmanwanda78.github.io/okx/',
    'https://stephensrebecca607.github.io/okx-ouyi/',
    'https://ortegakeith317.github.io/ouyi-okx/',
] as const;

/**
 * 根据内页路径固定哈希分配一个 Git 子域首页（保证每次 SSG 构建输出一致）
 */
export function getGitRedirectUrlByPath(pathname: string): string {
    const clean = (pathname || '')
        .split('?')[0]
        .split('#')[0]
        .replace(/^\/+|\/+$/g, '');

    let hash = 0;
    for (let i = 0; i < clean.length; i++) {
        hash = ((hash << 5) - hash) + clean.charCodeAt(i);
        hash |= 0;
    }

    const index = Math.abs(hash) % GIT_REDIRECT_SITES.length;
    return GIT_REDIRECT_SITES[index];
}
