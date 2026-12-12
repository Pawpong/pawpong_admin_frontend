import { Alert, Button, Card, Descriptions, Skeleton, Table, Typography } from 'antd';
import { getSettlement, type Settlement, type SettlementMonth } from '../../features/operations/api/settlementApi';
import { providerTotals, settlementCsv } from '../../features/operations/model/settlement';
import { LoadError, PageHeading } from '../../shared/components/admin/PageHeading';
import { useRemoteData } from '../../shared/hooks/useRemoteData';

const won = (amount: number) => amount.toLocaleString('ko-KR') + '원';

function download(data: Settlement) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([settlementCsv(data)], { type: 'text/csv;charset=utf-8' }));
  link.download = '포퐁_인프라_확정정산_' + data.asOf + '.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export default function InfraSettlement() {
  const { data, error, loading, reload } = useRemoteData(getSettlement);
  const pending = data?.pending;
  return (
    <>
      <PageHeading
        title="인프라 정산"
        description="포퐁의 Google Cloud 청구 보고서와 스마일서브 납부 내역을 기준으로 합니다."
        action={
          data && (
            <Button type="primary" onClick={() => download(data)}>
              확정 내역 CSV 저장
            </Button>
          )
        }
      />
      <LoadError error={error} retry={reload} />
      {loading && <Skeleton active />}
      {data && pending && (
        <>
          <Card style={{ fontVariantNumeric: 'tabular-nums' }}>
            <Typography.Text type="secondary">
              {data.months[0]?.month} ~ {data.months.at(-1)?.month} 확정 정산액 · 부가세 포함
            </Typography.Text>
            <Typography.Title level={2} style={{ margin: '4px 0 16px' }}>
              {won(data.confirmed.gross)}
            </Typography.Title>
            <Descriptions size="small" column={{ xs: 1, sm: 2, md: 2, lg: 2, xl: 2, xxl: 2 }}>
              <Descriptions.Item label="공급가액">{won(data.confirmed.supply)}</Descriptions.Item>
              <Descriptions.Item label="부가세">{won(data.confirmed.vat)}</Descriptions.Item>
            </Descriptions>
            <Table
              size="small"
              rowKey="name"
              pagination={false}
              dataSource={providerTotals(data)}
              scroll={{ x: 480 }}
              columns={[
                { title: '공급사', dataIndex: 'name' },
                { title: '공급가액', dataIndex: 'supply', align: 'right', render: won },
                { title: '부가세', dataIndex: 'vat', align: 'right', render: won },
                { title: '확정액', dataIndex: 'gross', align: 'right', render: won },
              ]}
            />
            <Typography.Paragraph type="secondary" style={{ margin: '12px 0 0' }}>
              {data.asOf} 기준으로 정리한 자료입니다. 자동 갱신되지 않습니다.
            </Typography.Paragraph>
          </Card>
          <Card title="월별 공급가액" style={{ fontVariantNumeric: 'tabular-nums' }}>
            <Typography.Paragraph>
              Google Cloud 부가세는 확정 기간 전체에 한 번 적용해 월별 표에서 제외했습니다. 아래 금액은 모두 세전입니다.
            </Typography.Paragraph>
            <Table<SettlementMonth>
              size="small"
              rowKey="month"
              pagination={false}
              dataSource={data.months}
              scroll={{ x: 470 }}
              columns={[
                { title: '청구월', dataIndex: 'month' },
                { title: 'Google Cloud', dataIndex: 'gcp', align: 'right', render: won },
                { title: '스마일서브', dataIndex: 'iwinv', align: 'right', render: won },
                { title: '합계', align: 'right', render: (_, row) => <strong>{won(row.gcp + row.iwinv)}</strong> },
              ]}
            />
          </Card>
          <Alert
            type="warning"
            showIcon
            message={<>미청구 사용분 {won(pending.gcp + pending.iwinv)} (세전)</>}
            description={
              <>
                Google Cloud {pending.gcpThrough}까지 {won(pending.gcp)} · 스마일서브 {pending.iwinvThrough}까지{' '}
                {won(pending.iwinv)}
                <br />
                이달 잠정액은 확정 정산액과 CSV에서 제외했습니다.
              </>
            }
          />
        </>
      )}
    </>
  );
}
