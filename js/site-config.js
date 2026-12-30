/* 관리자(admin.html)에서 내보낸 사이트 설정 파일.
   이 파일을 저장소에 커밋·푸시하면 공개 사이트에 반영됩니다.
   설정 없음: window.CROWN_CONFIG = null;
   형식 예:
   window.CROWN_CONFIG = {
     "hero": "이미지 경로 또는 URL",
     "covers": { "<도서ID>": "이미지 경로 또는 URL" },
     "middles": ["배너1", ...5],
     "cust": ["고객배너1", ...3],
     "stores": [ { "name": "교보문고", "icon": "아이콘", "pattern": "링크 템플릿({q}=제목)" }, ... ],
     "bookStores": { "<도서ID>": { "off": ["숨길 서점 이름"], "urls": { "서점 이름": "직접 구매 링크" } } }
   };
*/
window.CROWN_CONFIG = null;