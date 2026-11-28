---
title: "이식 가능한 기술 문서의 토대로서의 Markdown"
description: "MD2PDF 개발에서 얻은 통찰: 순수 텍스트 Markdown이 오래 살아남는 이유, PDF 변환의 숨은 난제, 그리고 이식성의 가치."
locale: "ko"
translationKey: "markdown-portable-documentation"
slug: "markdown-portable-documentation"
author: "girish-lade"
category: "documentation"
tags:
  - "markdown"
  - "documentation"
  - "pdf"
publishedAt: "2026-11-27"
cover:
  image: "../../../assets/blog/markdown-documentation.svg"
  alt: "순수 Markdown 원본이 페이지 분할된 PDF 문서로 변환되는 2단 도식"
featured: false
draft: true
reviewStatus: "pending-owner-review"
---

소프트웨어 도구는 바뀌고 클라우드 노트 서비스는 요금제를 변경하며 독점 문서 포맷은 작성자를 특정 편집기에 묶어 둡니다. 반면 순수 텍스트 Markdown은 어떤 텍스트 편집기에서도 읽히고, Git에서 깔끔하게 변경점이 비교되며, 웹페이지와 정적 블로그, 인쇄용 PDF로 자연스럽게 변환되기에 수십 년째 살아남아 있습니다.

**MD2PDF**(초기 저장소명 `ReadmePDF`)를 만들면서, 기술 Markdown을 실제로 읽기 좋은 PDF로 바꾸는 일에는 단순한 문법 제거 이상의 작업이 필요하다는 점을 깊이 배웠습니다.

## 엔지니어링에서 Markdown이 여전히 강력한 이유

기술 문서가 코드와 함께 `.md` 파일로 놓여 있을 때 얻는 이점은 분명합니다.

- **자연스러운 버전 관리:** 소스 코드와 동일한 줄 단위 Git diff로 문서 변경 내역을 검토할 수 있습니다.
- **제로 종속성:** 특정 출판 플랫폼이 사라지더라도 내 노트와 가이드는 온전히 남습니다.
- **구조적 시맨틱:** 제목, 코드 블록, 표, 인용문이 시맨틱 HTML과 정돈된 타이포그래피 위계로 곧바로 매핑됩니다.

## Markdown에서 PDF로 가는 길에 숨은 복잡성

저장소 웹페이지에서 브라우저 기본 'PDF로 인쇄'를 누르는 것만으로는 정돈된 결과물이 나오기 어렵습니다. 제대로 된 기술 출판은 다음 단계를 차례로 풀어야 합니다.

1. **GFM 파싱과 살균(Sanitization):** 표, 체크리스트, 취소선을 지원하는 GitHub-Flavored Markdown을 다룰 때 외부 저장소 문서를 HTML로 변환한다면 `DOMPurify`를 통한 스크립트 살균이 필수입니다.
2. **코드 블록과 수학 수식:** 기술 노트는 페이지 여백에서 잘리지 않는 구문 강조 코드 블록과 `KaTeX` 수식 조판을 필요로 합니다.
3. **페이지 분할과 챕터 조립:** 다중 파일 문서 북은 챕터 순서 배치, 표지 생성, 링크된 목차, 제목 직후 어색한 페이지 끊김 방지 규칙이 중요합니다.
4. **명시적인 네트워크 경계:** 로컬 `.md` 변환은 브라우저 내부에서 끝낼 수 있지만, GitHub 저장소에서 챕터를 가져오는 기능은 명시적인 외부 API 요청이 발생함을 밝혀야 합니다.

## 이식성 자체가 하나의 디자인 기능입니다

Astro 기반 기술 저널에서도 모든 글을 검증된 YAML 프론트매터를 갖춘 독립 `.md` 파일로 유지하면 글의 소유권이 언제나 작성자에게 남습니다. 웹 정적 HTML로 발행되든 MD2PDF를 거쳐 오프라인 PDF 핸드북으로 묶이든, 순수 텍스트 Markdown은 기술 지식을 오래 안전하게 보관할 수 있게 합니다.
