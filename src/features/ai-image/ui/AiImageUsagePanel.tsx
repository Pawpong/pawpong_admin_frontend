import { Button, Segmented, Table, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { ReloadOutlined } from '@ant-design/icons';

import { LoadError, Metric } from '../../../shared/components/admin/PageHeading';
import type { AiImageUsageDays, AiImageUsageUser } from '../api/aiImageApi';
import { useAiImageUsage } from '../hooks/useAiImageUsage';
import { AiImageJobUser } from './AiImageJobUser';

const PERIOD_OPTIONS: { value: AiImageUsageDays; label: string }[] = [
  { value: 1, label: '오늘' },
  { value: 7, label: '7일' },
  { value: 30, label: '30일' },
];

/** 추정 비용 표기. 토큰으로 계산한 값이라 항상 "(추정)"을 붙인다. */
function formatEstimatedUsd(value: number): string {
  return `$${value.toFixed(4)} (추정)`;
}

const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'short', timeStyle: 'short' });

/** 사용자별 AI 이미지 사용량 (기간 선택 + 합계 + 비용순 표) */
export function AiImageUsagePanel() {
  const { days, setDays, usage, loading, error, refetch } = useAiImageUsage();
  const totals = usage?.totals;

  const columns: ColumnsType<AiImageUsageUser> = [
    {
      title: '사용자',
      key: 'user',
      width: 240,
      render: (_, row) => <AiImageJobUser job={row} />,
    },
    { title: '요청', dataIndex: 'total', key: 'total', width: 80, align: 'right' },
    { title: '성공', dataIndex: 'succeeded', key: 'succeeded', width: 80, align: 'right' },
    { title: '실패', dataIndex: 'failed', key: 'failed', width: 80, align: 'right' },
    {
      title: '추정 비용',
      dataIndex: 'estimatedCostUsd',
      key: 'estimatedCostUsd',
      width: 150,
      align: 'right',
      render: (value: number) => formatEstimatedUsd(value),
    },
    {
      title: '마지막 요청',
      dataIndex: 'lastCreatedAt',
      key: 'lastCreatedAt',
      width: 150,
      render: (value: string) => formatDateTime(value),
    },
  ];

  return (
    <div>
      <div className="filter-bar">
        <span>기간</span>
        <Segmented<AiImageUsageDays> options={PERIOD_OPTIONS} value={days} onChange={setDays} />
        <Button icon={<ReloadOutlined />} loading={loading} onClick={refetch}>
          새로고침
        </Button>
      </div>
      <LoadError error={error} retry={refetch} />
      <div className="metric-grid">
        <Metric label="생성 요청" value={totals ? `${totals.total.toLocaleString()}건` : '—'} />
        <Metric label="성공" value={totals ? `${totals.succeeded.toLocaleString()}건` : '—'} />
        <Metric label="실패" value={totals ? `${totals.failed.toLocaleString()}건` : '—'} />
        <Metric
          label="추정 비용"
          value={totals ? `$${totals.estimatedCostUsd.toFixed(4)}` : '—'}
          note="(추정) 토큰으로 계산한 값이라 실제 청구액과 다를 수 있어요."
        />
      </div>
      <p style={{ fontSize: 12, color: 'var(--color-grayscale-gray5)', margin: '0 0 12px' }}>
        {usage ? (
          <Tooltip title="한국 시간 기준">
            {formatDateTime(usage.since)}부터 집계 · 추정 비용 많은 순 최대 100명
          </Tooltip>
        ) : (
          '추정 비용 많은 순 최대 100명'
        )}
      </p>
      <Table
        rowKey={(row) => `${row.userRole}:${row.userId}`}
        columns={columns}
        dataSource={usage?.users ?? []}
        loading={loading}
        pagination={false}
        scroll={{ x: 780 }}
        locale={{ emptyText: '이 기간에 AI 이미지 생성 요청이 없어요.' }}
      />
    </div>
  );
}
