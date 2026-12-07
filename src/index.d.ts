export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface VerifyResidentCardImageInput {
	/** 주민등록증 앞면 이미지(JPG·PNG 등) 또는 PDF 파일 하나입니다. 50MB 이하이며, PDF는 첫 페이지만 확인합니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
}
/** 주민등록증 이미지 진위확인 */
export function verifyResidentCardImage(input: VerifyResidentCardImageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface VerifyDriverLicenseImageInput {
	/** 운전면허증 앞면 이미지(JPG·PNG 등) 또는 PDF 파일 하나입니다. 50MB 이하이며, PDF는 첫 페이지만 확인합니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
}
/** 운전면허증 이미지 진위확인 */
export function verifyDriverLicenseImage(input: VerifyDriverLicenseImageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface VerifyPassportImageInput {
	/** 여권 인적사항면(사진이 있는 면) 이미지(JPG·PNG 등) 또는 PDF 파일 하나입니다. 50MB 이하이며, PDF는 첫 페이지만 확인합니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
}
/** 여권 이미지 진위확인 */
export function verifyPassportImage(input: VerifyPassportImageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	verifyResidentCardImage(input: VerifyResidentCardImageInput, options?: ApickOptions): Promise<ApickResponse>;
	verifyDriverLicenseImage(input: VerifyDriverLicenseImageInput, options?: ApickOptions): Promise<ApickResponse>;
	verifyPassportImage(input: VerifyPassportImageInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof verifyResidentCardImage;
export default main;
