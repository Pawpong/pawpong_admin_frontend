import './register-typescript.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { AI_IMAGE_FILTER_TEMPLATES } = await import('../src/features/ai-image/model/filterTemplates.ts');

test('템플릿은 백엔드 필터 생성 제한 안에 있고 이름이 겹치지 않는다', () => {
  assert.equal(new Set(AI_IMAGE_FILTER_TEMPLATES.map(({ name }) => name)).size, AI_IMAGE_FILTER_TEMPLATES.length);
  for (const { name, description, prompt } of AI_IMAGE_FILTER_TEMPLATES) {
    assert.ok(name.length <= 50 && description.length <= 200 && prompt.length > 0 && prompt.length <= 2000, name);
  }
});

test('도트 후처리는 픽셀 스타일에만 걸린다', () => {
  for (const { prompt, postProcessType } of AI_IMAGE_FILTER_TEMPLATES) {
    assert.equal(postProcessType, prompt.includes('pixel art') ? 'pixelate' : 'none');
  }
});
