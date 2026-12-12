import type { Settlement } from '../api/settlementApi';

export function providerTotals({ months, confirmed }: Settlement) {
  const gcp = months.reduce((sum, row) => sum + row.gcp, 0);
  const iwinv = months.reduce((sum, row) => sum + row.iwinv, 0);
  const iwinvVat = months.reduce((sum, row) => sum + row.iwinvVat, 0);
  return [
    { name: 'Google Cloud', supply: gcp, vat: confirmed.gcpVat, gross: gcp + confirmed.gcpVat },
    { name: '스마일서브', supply: iwinv, vat: iwinvVat, gross: iwinv + iwinvVat },
  ];
}

// 정산용 파일에는 아직 청구되지 않은 금액을 포함하지 않는다.
export function settlementCsv(data: Settlement) {
  const { confirmed, months } = data;
  const rows = [
    ['포퐁 인프라 확정 정산', '조회 기준일', data.asOf, '단위 원'],
    ['공급사', '공급가액', '부가세', '합계'],
    ...providerTotals(data).map((row) => [row.name, row.supply, row.vat, row.gross]),
    ['확정 합계', confirmed.supply, confirmed.vat, confirmed.gross],
    [],
    ['청구월', 'Google Cloud 공급가액', '스마일서브 공급가액', '공급가액 합계'],
    ...months.map((row) => [row.month, row.gcp, row.iwinv, row.gcp + row.iwinv]),
  ];
  return '\uFEFF' + rows.map((row) => row.join(',')).join('\r\n');
}
