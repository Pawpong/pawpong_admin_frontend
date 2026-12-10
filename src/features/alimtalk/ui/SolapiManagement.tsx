import { useCallback, useEffect, useState } from 'react';
import { Alert, Button, Form, Grid, Input, Modal, Select, Space, Statistic, Table, Tag, Typography, message } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import apiClient from '../../../shared/api/axios';
import type { ApiResponse } from '../../../shared/types/api.types';

type Template = { templateId: string; name: string; content: string; categoryCode: string; status: string; comments?: { content: string }[] };
type Category = { code: string; name: string };
type Page = { templateList: Template[]; nextKey?: string };
type Draft = { name: string; content: string; categoryCode: string };

const statusNames: Record<string, string> = { PENDING: '검수 전', INSPECTING: '검수 중', APPROVED: '승인', REJECTED: '반려' };

export function SolapiManagement() {
  const screens = Grid.useBreakpoint();
  const [balance, setBalance] = useState<number>();
  const [page, setPage] = useState<Page>();
  const [categories, setCategories] = useState<Category[]>([]);
  const [keys, setKeys] = useState<string[]>(['']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<Template>();
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm<Draft>();

  const load = useCallback(async (startKey = '') => {
    setLoading(true);
    setError('');
    try {
      const [balanceResult, templateResult, categoryResult] = await Promise.allSettled([
        apiClient.get<ApiResponse<{ balance: number }>>('/alimtalk-admin/solapi/balance'),
        apiClient.get<ApiResponse<Page>>('/alimtalk-admin/solapi/templates', { params: startKey ? { startKey } : {} }),
        apiClient.get<ApiResponse<Category[]>>('/alimtalk-admin/solapi/categories'),
      ]);
      if (balanceResult.status === 'fulfilled') setBalance(balanceResult.value.data.data.balance);
      else setBalance(undefined);
      if (templateResult.status === 'fulfilled') setPage(templateResult.value.data.data);
      else setPage(undefined);
      if (categoryResult.status === 'fulfilled') setCategories(categoryResult.value.data.data);
      else setCategories([]);
      if ([balanceResult, templateResult, categoryResult].some(result => result.status === 'rejected')) {
        setError('일부 솔라피 정보를 불러오지 못했습니다. 서버 설정과 API 권한을 확인해 주세요.');
      }
    } catch {
      setError('솔라피 정보를 불러오지 못했습니다. 서버 설정과 API 권한을 확인해 주세요.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void Promise.resolve().then(() => load()); }, [load]);

  const create = async (values: Draft) => {
    setSubmitting(true);
    try {
      if (editing) {
        await apiClient.put(`/alimtalk-admin/solapi/templates/${encodeURIComponent(editing.templateId)}`, values);
      } else {
        await apiClient.post('/alimtalk-admin/solapi/templates', values);
      }
      message.success('저장했습니다. 검수 요청은 별도로 진행해 주세요.');
      setVisible(false);
      setEditing(undefined);
      form.resetFields();
      setKeys(['']);
      await load();
    } catch {
      message.error('저장 결과를 확인하지 못했습니다. 목록을 새로고침해 반영 여부를 확인해 주세요.');
    } finally { setSubmitting(false); }
  };

  const inspect = (template: Template) => Modal.confirm({
    title: '카카오 검수를 요청할까요?',
    content: `${template.name} 템플릿을 검수 요청합니다.`,
    okText: '검수 요청', cancelText: '취소',
    onOk: async () => {
      try {
        await apiClient.put(`/alimtalk-admin/solapi/templates/${encodeURIComponent(template.templateId)}/inspection`, {});
        message.success('검수를 요청했습니다.');
        await load(keys[keys.length - 1]);
      } catch { message.error('검수 요청 결과를 확인하지 못했습니다. 목록에서 현재 상태를 확인해 주세요.'); }
    },
  });

  return <section aria-label="솔라피 관리" style={{ marginBottom: 32 }}>
    <Space style={{ width: '100%', justifyContent: 'space-between', marginBottom: 16 }} wrap>
      <Statistic title="솔라피 잔액" value={balance ?? '—'} suffix="원" loading={loading} />
      <Space wrap><Button icon={<ReloadOutlined />} onClick={() => void load(keys[keys.length - 1])} loading={loading}>조회</Button>
        <Button icon={<PlusOutlined />} onClick={() => { setEditing(undefined); form.resetFields(); setVisible(true); }} disabled={!categories.length}>솔라피 템플릿 등록</Button></Space>
    </Space>
    {error && <Alert type="error" showIcon message={error} style={{ marginBottom: 16 }} />}
    <Typography.Title level={4}>솔라피 템플릿 및 검수</Typography.Title>
    <Table<Template> rowKey="templateId" dataSource={page?.templateList ?? []} loading={loading} pagination={false} size={screens.md ? 'middle' : 'small'} scroll={{ x: screens.md ? 750 : 360 }}
      expandable={{ rowExpandable: item => Boolean(item.comments?.length), expandedRowRender: item => <div>{item.comments?.map((comment, index) => <p key={index}>{comment.content}</p>)}</div> }}
      columns={[
        { title: '이름', dataIndex: 'name', render: (name: string, item: Template) => <Typography.Link onClick={() => Modal.info({ title: name, content: <div><p>{item.templateId}</p><p style={{ whiteSpace: 'pre-wrap' }}>{item.content}</p></div>, okText: '닫기' })}>{name}</Typography.Link> },
        { title: '템플릿 ID', dataIndex: 'templateId', responsive: ['md'] },
        { title: '내용', dataIndex: 'content', ellipsis: true, responsive: ['md'] },
        { title: '검수 상태', dataIndex: 'status', render: (status: string) => <Tag color={status === 'APPROVED' ? 'green' : status === 'REJECTED' ? 'red' : 'default'}>{statusNames[status] ?? status}</Tag> },
        { title: '관리', render: (_, item) => <Space size={4}><Button size="small" onClick={() => { setEditing(item); form.setFieldsValue(item); setVisible(true); }} disabled={!['PENDING', 'REJECTED'].includes(item.status)}>수정</Button><Button size="small" onClick={() => inspect(item)} disabled={item.status !== 'PENDING'}>검수 요청</Button></Space> },
      ]} />
    <Space style={{ marginTop: 12 }}>
      <Button disabled={keys.length <= 1 || loading} onClick={() => { const next = keys.slice(0, -1); setKeys(next); void load(next[next.length - 1]); }}>이전</Button>
      <Button disabled={!page?.nextKey || loading} onClick={() => { if (page?.nextKey) { setKeys([...keys, page.nextKey]); void load(page.nextKey); } }}>다음</Button>
    </Space>
    <Modal title={editing ? '솔라피 템플릿 수정' : '솔라피 템플릿 등록'} open={visible} onCancel={() => setVisible(false)} onOk={() => form.submit()} confirmLoading={submitting} okText="저장" cancelText="취소">
      <Form form={form} layout="vertical" onFinish={create}>
        <Form.Item name="name" label="템플릿 이름" rules={[{ required: true, whitespace: true }]}><Input maxLength={100} /></Form.Item>
        <Form.Item name="categoryCode" label="카테고리" rules={[{ required: true }]}><Select showSearch optionFilterProp="label" options={categories.map(category => ({ value: category.code, label: `${category.name} (${category.code})` }))} /></Form.Item>
        <Form.Item name="content" label="내용" rules={[{ required: true, whitespace: true }]}><Input.TextArea rows={6} maxLength={1000} showCount /></Form.Item>
      </Form>
    </Modal>
  </section>;
}
