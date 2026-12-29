import type { AiImagePostProcessType } from '../api/aiImageApi';

/** 필터 추가 폼을 한 번에 채우는 템플릿 */
export interface AiImageFilterTemplate {
  name: string;
  description: string;
  prompt: string;
  /** 폼 기본값의 제외 요소(photorealistic, 3D render, humans)가 실사·입체 스타일과 부딪히므로 비운다 */
  negativePrompt: '';
  /** 실사·입체 스타일은 도트 격자를 씌우면 질감이 사라져 none 으로 둔다 */
  postProcessType: AiImagePostProcessType;
}

export const AI_IMAGE_FILTER_TEMPLATES: AiImageFilterTemplate[] = [
  {
    name: '양모펠트 키링',
    description: '우리 아이를 폭신한 양모펠트 키링으로 만들어요',
    prompt:
      'Turn the pet in this photo into a small handmade needle-felted wool keychain charm hanging from a simple metal ring. Keep the pet recognizable: same coat color, markings, ear shape, eye color and facial expression as the photo. It must clearly read as felted wool, not real fur: matte compacted wool fibers, simplified rounded shapes, slightly uneven surface, a few loose fibers, small black bead eyes and a stitched nose. Background: a plain off-white wall, completely empty. Do not reuse the background of the original photo. No plants, windows, furniture, extra props or bokeh lights. It should look like an ordinary unedited phone snapshot: soft even neutral daylight, natural slightly muted colors, small handmade imperfections. No golden glow, no sparkles, no dramatic lighting, no HDR, no over-sharpened detail, no text.',
    negativePrompt: '',
    postProcessType: 'none',
  },
  {
    name: '블리스터 팩 피규어',
    description: '우리 아이를 장난감 패키지 속 피규어로 만들어요',
    prompt:
      'Turn the pet in this photo into a small vinyl toy figure inside a clear plastic blister pack on a plain butter-yellow backing card, seen straight from the front. Keep the pet recognizable: same coat color, markings, ear shape, eye color and facial expression as the photo. Smooth simplified molded vinyl with painted details, not real fur. Next to the figure, only one small bone and one small yellow paw badge. Background: a plain light gray surface, completely empty. Do not reuse the background of the original photo. No plants, windows, furniture, extra props or bokeh lights. It should look like an ordinary unedited phone snapshot: soft even neutral daylight, natural slightly muted colors, small handmade imperfections. No golden glow, no sparkles, no dramatic lighting, no HDR, no over-sharpened detail, no text.',
    negativePrompt: '',
    postProcessType: 'none',
  },
  {
    name: '버섯탈 봉제인형',
    description: '우리 아이에게 빨간 버섯 모자를 씌워 봉제인형으로 만들어요',
    prompt:
      'Turn the pet in this photo into a palm-sized plush doll wearing a red mushroom cap hood with white spots. Keep the pet recognizable: same coat color, markings, ear shape, eye color and facial expression as the photo. It must clearly read as a sewn plush toy, not a real animal: short plush fabric, visible seams, simplified stuffed body, plastic button eyes and an embroidered nose. Background: a plain cream surface and wall, completely empty. Do not reuse the background of the original photo. No plants, windows, furniture, extra props or bokeh lights. It should look like an ordinary unedited phone snapshot: soft even neutral daylight, natural slightly muted colors, small handmade imperfections. No golden glow, no sparkles, no dramatic lighting, no HDR, no over-sharpened detail, no text.',
    negativePrompt: '',
    postProcessType: 'none',
  },
  {
    name: '가챠 캡슐 키링',
    description: '우리 아이를 투명 캡슐 속 미니 피규어로 만들어요',
    prompt:
      'Turn the pet in this photo into a tiny painted plastic figure inside a clear round gacha capsule keychain with a silver ball chain, lying on its own on a plain surface. The capsule is the only subject: centered, large, filling most of the frame, with the whole capsule and chain visible. No hands, no fingers, no people. Keep the pet recognizable: same coat color, markings, ear shape, eye color and facial expression as the photo. Simplified molded figure, not real fur. A few tiny pale yellow star confetti pieces scattered loosely around the figure inside the capsule. Background: a plain pale gray surface, completely empty. Do not reuse the background of the original photo. No plants, windows, furniture, extra props or bokeh lights. It should look like an ordinary unedited phone snapshot: soft even neutral daylight, natural slightly muted colors, small handmade imperfections. No golden glow, no sparkles, no dramatic lighting, no HDR, no over-sharpened detail, no text.',
    negativePrompt: '',
    postProcessType: 'none',
  },
  {
    name: '겨울 스노우볼',
    description: '우리 아이를 눈 내리는 스노우볼 속에 담아요',
    prompt:
      'Turn the pet in this photo into a small painted resin figure inside a simple glass snow globe with a plain wooden base, wearing a small butter-yellow knit scarf. Keep the pet recognizable: same coat color, markings, ear shape, eye color and facial expression as the photo. Simplified sculpted figure, not real fur. A little white artificial snow on the ground and a few plain white flakes, nothing glowing. Background: a plain pale blue-gray surface and wall, completely empty. Do not reuse the background of the original photo. No plants, windows, furniture, extra props or bokeh lights. It should look like an ordinary unedited phone snapshot: soft even neutral daylight, natural slightly muted colors, small handmade imperfections. No golden glow, no sparkles, no dramatic lighting, no HDR, no over-sharpened detail, no text.',
    negativePrompt: '',
    postProcessType: 'none',
  },
  {
    name: '손가락 위 클레이',
    description: '우리 아이를 손끝에 앉은 작은 클레이 인형으로 만들어요',
    prompt:
      'Turn the pet in this photo into a tiny handmade polymer clay figurine sitting on the tip of an index finger. Keep the pet recognizable: same coat color, markings, ear shape, eye color and facial expression as the photo. It must clearly read as clay, not real fur: matte solid clay, curls shown as simple sculpted lumps and tool marks, faint fingerprints, simplified chubby proportions. Background: a plain beige wall, completely empty. Do not reuse the background of the original photo. No plants, windows, furniture, extra props or bokeh lights. It should look like an ordinary unedited phone snapshot: soft even neutral daylight, natural slightly muted colors, small handmade imperfections. No golden glow, no sparkles, no dramatic lighting, no HDR, no over-sharpened detail, no text.',
    negativePrompt: '',
    postProcessType: 'none',
  },
  {
    name: '우리 애기 사람 버전',
    description: '우리 아이가 사람 아기라면 어떤 모습일지 그려요',
    prompt:
      "Reimagine the pet in this photo as a real Korean toddler whose hair color and hair texture match the pet's coat (same shade, not lighter or blonder), with the same facial expression and mood as the pet in the photo, sitting upright and facing the camera like the pet, wearing a plain cream knit sweater and a small yellow scarf. Natural child's face with real skin texture and slightly messy hair, not a doll-like or retouched face. Background: a plain light beige wall and floor, completely empty. Do not reuse the background of the original photo. No plants, windows, furniture, extra props or bokeh lights. It should look like an ordinary unedited phone snapshot: soft even neutral daylight, natural slightly muted colors, small handmade imperfections. No golden glow, no sparkles, no dramatic lighting, no HDR, no over-sharpened detail, no text.",
    negativePrompt: '',
    postProcessType: 'none',
  },
  {
    name: '픽셀 증명사진',
    description: '우리 아이를 16비트 도트 증명사진으로 만들어요',
    prompt:
      "Convert the pet in this photo into a cute 16-bit retro pixel art ID portrait (head and upper chest centered, front-facing). Preserve the pet's exact appearance, fur/coat color, markings, ear shape, eye color, and facial expression from the photo. Use crisp, sharp square pixels with no blur or anti-aliasing, warm dark brown (#513E2F) pixel outlines, soft pixel shading, and a solid pastel butter yellow (#FADC9E) background. Clean centered ID photo framing, no text, no border, no extra objects.",
    negativePrompt: '',
    postProcessType: 'pixelate',
  },
];
