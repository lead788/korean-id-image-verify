# korean-id-image-verify — 신분증 이미지 진위확인 (Korean ID image authenticity verification)

[![npm](https://img.shields.io/npm/v/korean-id-image-verify.svg)](https://www.npmjs.com/package/korean-id-image-verify) [![license](https://img.shields.io/npm/l/korean-id-image-verify.svg)](LICENSE)

**신분증 사진을 올리면 판독 후 진위를 확인하는 Node.js 라이브러리.** Verify Korean ID authenticity directly from an ID photo.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify) · [개발가이드](https://apick.app/dev_guide/identi_card_image1?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-id-image-verify
```

```js
const { verifyResidentCardImage } = require('korean-id-image-verify');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await verifyResidentCardImage({ image: 'sample-image' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await verifyResidentCardImage({ image: 'sample-image' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**주민등록증 이미지 진위확인** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/identi_card_image/1/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/identi_card_image/1 \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [주민등록증 이미지 진위확인 개발가이드](https://apick.app/dev_guide/identi_card_image1?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-id-image-verify` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-id-image-verify').verifyResidentCardImage({'image':'sample-image'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { verifyResidentCardImage } = require('korean-id-image-verify');

const result = await verifyResidentCardImage({ image: 'sample-image' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `verifyResidentCardImage()` | 주민등록증 이미지 진위확인 | 60P |
| `verifyDriverLicenseImage()` | 운전면허증 이미지 진위확인 | 60P |
| `verifyPassportImage()` | 여권 이미지 진위확인 | 60P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `verifyResidentCardImage(input, options?)` — 주민등록증 이미지 진위확인

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 주민등록증 앞면 이미지(JPG·PNG 등) 또는 PDF 파일 하나입니다. 50MB 이하이며, PDF는 첫 페이지만 확인합니다. |

응답 예시:

```json
{
  "data": {
    "ic_id": 122050,
    "type": 1,
    "result": 1,
    "msg": "",
    "parsed": {
      "name": "홍길동",
      "rrn1": "900101",
      "rrn2": "1******",
      "date": "20230101"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 4700,
    "pl_id": 129505
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 400 | - | 이미지 또는 PDF 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | JPG 이미지로 변환한 뒤 다시 보내 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### `verifyDriverLicenseImage(input, options?)` — 운전면허증 이미지 진위확인

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 운전면허증 앞면 이미지(JPG·PNG 등) 또는 PDF 파일 하나입니다. 50MB 이하이며, PDF는 첫 페이지만 확인합니다. |

응답 예시:

```json
{
  "data": {
    "ic_id": 124343,
    "type": 2,
    "result": 1,
    "msg": "운전면허 정보가 일치합니다.",
    "parsed": {
      "name": "홍길동",
      "birth_y": "1990",
      "birth_m": "01",
      "birth_d": "01",
      "rrn1": "900101",
      "rrn2": "1******",
      "licen_no0": "11",
      "licen_no1": "22",
      "licen_no2": "333333",
      "licen_no3": "44",
      "ghost_num": "1A2B3C"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 4319,
    "pl_id": 132194
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 400 | - | 이미지 또는 PDF 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | JPG 이미지로 변환한 뒤 다시 보내 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 조회 결과를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### `verifyPassportImage(input, options?)` — 여권 이미지 진위확인

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 여권 인적사항면(사진이 있는 면) 이미지(JPG·PNG 등) 또는 PDF 파일 하나입니다. 50MB 이하이며, PDF는 첫 페이지만 확인합니다. |

응답 예시:

```json
{
  "data": {
    "ic_id": 125556,
    "type": 3,
    "result": 1,
    "msg": "여권정보가 일치 합니다.",
    "parsed": {
      "name": "홍길동",
      "pass_num": "M12345678",
      "made_date": "20230101",
      "exp_date": "20330101",
      "birth_date": "19900101",
      "pass_code": "M12345678<KOR9001011M3301011<<<<<<<<<<<<<<00"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 5786,
    "pl_id": 133627
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 400 | - | 이미지 또는 PDF 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |
| 424 | - | JPG 이미지로 변환한 뒤 다시 보내 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**입력값 대신 사진만으로 되나요?**

네. image 에 사진을 넘기면 항목을 읽어 진위를 확인합니다.

**개인정보는 저장되나요?**

이 라이브러리는 입력값을 에이픽 API 로 전달만 하며 자체 저장소를 두지 않습니다.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-id-verify | [npm](https://www.npmjs.com/package/korean-id-verify) | [GitHub](https://github.com/lead788/korean-id-verify) |
| korean-id-ocr | [npm](https://www.npmjs.com/package/korean-id-ocr) | [GitHub](https://github.com/lead788/korean-id-ocr) |

## 링크

- [개발가이드](https://apick.app/dev_guide/identi_card_image1?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-image-verify)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
