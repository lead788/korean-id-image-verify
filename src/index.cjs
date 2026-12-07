'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	verifyResidentCardImage: { path: "/rest/identi_card_image/1", method: "POST" },
	verifyDriverLicenseImage: { path: "/rest/identi_card_image/2", method: "POST" },
	verifyPassportImage: { path: "/rest/identi_card_image/3", method: "POST" },
};

/** 주민등록증 이미지 진위확인 */
function verifyResidentCardImage(input, options) {
	return request(OPS.verifyResidentCardImage, input, options);
}

/** 운전면허증 이미지 진위확인 */
function verifyDriverLicenseImage(input, options) {
	return request(OPS.verifyDriverLicenseImage, input, options);
}

/** 여권 이미지 진위확인 */
function verifyPassportImage(input, options) {
	return request(OPS.verifyPassportImage, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		verifyResidentCardImage: bind(verifyResidentCardImage),
		verifyDriverLicenseImage: bind(verifyDriverLicenseImage),
		verifyPassportImage: bind(verifyPassportImage),
	};
}

module.exports = verifyResidentCardImage;
module.exports.default = verifyResidentCardImage;
Object.assign(module.exports, { verifyResidentCardImage, verifyDriverLicenseImage, verifyPassportImage, createClient, ApickError });
