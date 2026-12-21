import { useCallback, useEffect, useState } from 'react';

import { aiImageApi, type AiImageUsage, type AiImageUsageDays } from '../api/aiImageApi';

/** AI 이미지 사용량 조회 훅. 기간을 바꾸면 다시 불러온다. */
export function useAiImageUsage() {
  const [days, setDays] = useState<AiImageUsageDays>(1);
  const [usage, setUsage] = useState<AiImageUsage | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  const fetchUsage = useCallback(async () => {
    setLoading(true);
    setError(undefined);
    try {
      setUsage(await aiImageApi.getUsage(days));
    } catch (caught) {
      console.error('Failed to fetch AI image usage:', caught);
      setError('AI 이미지 사용량을 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  }, [days]);

  useEffect(() => {
    // 기간이 바뀔 때마다 서버 집계를 다시 받아온다 (레포 전반의 데이터 조회 훅과 동일 패턴)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsage();
  }, [fetchUsage]);

  return { days, setDays, usage, loading, error, refetch: fetchUsage };
}
