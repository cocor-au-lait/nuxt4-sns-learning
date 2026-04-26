/**
 * 全ドメインで共有する $fetch インスタンスを生成する。
 * baseURL・共通ヘッダー等の変更はここに集約する。
 */
export const useApiFetch = () => {
  const { public: { apiBase } } = useRuntimeConfig()
  return $fetch.create({ baseURL: apiBase as string })
}
